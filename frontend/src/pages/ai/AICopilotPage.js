import React, { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  InputLabel,
  LinearProgress,
  MenuItem,
  Paper,
  Select,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import SendIcon from "@mui/icons-material/Send";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../components/userinterface/Header";
import Footer from "../../components/userinterface/Footer";
import { getData, postData } from "../../services/api/FetchNodeServices";

const SAMPLE_RESUME = `Full Stack Developer with 2.5 years of experience building web applications using React.js, JavaScript, Node.js, Express, and MongoDB. Designed REST APIs, implemented JWT authentication, and improved frontend bundle performance by 30%. Familiar with Git, SQL, HTML5, CSS3, and Material UI.`;

const MODE_LIST = ["match", "cover_letter", "interview_prep", "chat"];

export default function AICopilotPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialJobId = params.get("jobid") || "";
  const initialMode = params.get("mode") || "match";
  const initialTab = Math.max(0, MODE_LIST.indexOf(initialMode));

  const [tab, setTab] = useState(initialTab);
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(initialJobId);
  const [targetRole, setTargetRole] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [aiStatus, setAiStatus] = useState({ provider: "local-nlp", label: "Built-in Local NLP Engine", llmConfigured: false });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I am your JobsSpider AI Career Copilot. Paste your resume or pick a job on the left, then ask me anything about resume tailoring, skill gaps, or interview prep.",
    },
  ]);

  useEffect(() => {
    const init = async () => {
      try {
        const [statusRes, jobsRes] = await Promise.all([
          getData("ai/status"),
          getData("companyjobs/display_all"),
        ]);
        if (statusRes?.status) setAiStatus(statusRes);
        if (jobsRes?.status && Array.isArray(jobsRes.data)) setJobs(jobsRes.data);
      } catch (err) {
        console.error("Failed to initialize AI Copilot:", err);
      }
    };
    init();
  }, []);

  const currentMode = MODE_LIST[tab];

  const handleAnalyze = async (overrideMode) => {
    const modeToRun = overrideMode || currentMode;
    if (modeToRun === "chat") return;
    if (!resumeText.trim() && modeToRun !== "interview_prep") {
      Swal.fire("Resume Needed", "Please paste your resume text or click 'Load Sample Resume'.", "info");
      return;
    }

    setLoading(true);
    const res = await postData("ai/analyze", {
      resumeText,
      jobid: selectedJobId || undefined,
      targetRole,
      mode: modeToRun,
    });
    setLoading(false);

    if (res?.status) {
      setResult(res.data);
      if (res.provider) {
        setAiStatus((prev) => ({ ...prev, provider: res.provider, label: res.label || prev.label }));
      }
    } else {
      Swal.fire("Notice", res?.message || "Unable to complete AI analysis.", "warning");
    }
  };

  const handleSendChat = async (customText) => {
    const text = (customText ?? chatInput).trim();
    if (!text) return;

    const nextMessages = [...chatMessages, { role: "user", content: text }];
    setChatMessages(nextMessages);
    if (!customText) setChatInput("");
    setChatLoading(true);

    const res = await postData("ai/chat", {
      messages: nextMessages,
      resumeText,
      jobid: selectedJobId || undefined,
    });
    setChatLoading(false);

    if (res?.status && res.reply) {
      setChatMessages((prev) => [...prev, { role: "assistant", content: res.reply }]);
    } else {
      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", content: res?.message || "Sorry, I could not generate a response right now." },
      ]);
    }
  };

  const handleCopyCoverLetter = () => {
    if (!result?.coverLetter) return;
    navigator.clipboard.writeText(result.coverLetter);
    Swal.fire({ icon: "success", title: "Copied!", text: "Cover letter copied to clipboard.", timer: 1300, showConfirmButton: false });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Header />

      <Box sx={{ flex: 1, width: "100%", maxWidth: 1120, mx: "auto", px: { xs: 2, md: 4 }, py: 5 }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2, mb: 3 }}>
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AutoAwesomeIcon sx={{ color: "#2563eb" }} />
              <Typography sx={{ fontWeight: 800, fontSize: { xs: "1.6rem", md: "2rem" }, color: "#0f172a" }}>
                AI Career Copilot
              </Typography>
            </Box>
            <Typography sx={{ color: "#64748b", mt: 0.5 }}>
              Analyze resume-to-job match, generate tailored cover letters, and practice interviews.
            </Typography>
          </Box>
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
            label={`Engine: ${aiStatus.label}`}
            sx={{
              bgcolor: aiStatus.llmConfigured ? "#ecfdf5" : "#eff6ff",
              color: aiStatus.llmConfigured ? "#065f46" : "#1e40af",
              fontWeight: 700,
              px: 1,
            }}
          />
        </Box>

        {!aiStatus.llmConfigured && (
          <Alert severity="info" sx={{ mb: 3, borderRadius: 2.5 }}>
            Running in <strong>Built-in Local NLP Engine</strong> mode. To enable full generative LLM responses, add a free{" "}
            <code>GROQ_API_KEY</code> or <code>GEMINI_API_KEY</code> to <code>backend/.env</code> and restart the backend.
          </Alert>
        )}

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "380px minmax(0, 1fr)" }, gap: 3, alignItems: "start" }}>
          {/* Left Panel: Inputs */}
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #e2e8f0", bgcolor: "#ffffff" }}>
            <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "#0f172a", mb: 2 }}>
              1. Target Job & Resume
            </Typography>

            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel>Select Job (Optional)</InputLabel>
              <Select
                label="Select Job (Optional)"
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
              >
                <MenuItem value="">Custom Role / General</MenuItem>
                {jobs.map((j) => (
                  <MenuItem key={j.jobid} value={String(j.jobid)}>
                    {j.jobtype} — {j.companyname}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {!selectedJobId && (
              <TextField
                fullWidth
                size="small"
                label="Target Role (e.g. React Developer)"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                sx={{ mb: 2 }}
              />
            )}

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
              <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, color: "#334155" }}>
                Your Resume / Skills Summary
              </Typography>
              <Button
                size="small"
                onClick={() => setResumeText(SAMPLE_RESUME)}
                sx={{ textTransform: "none", fontWeight: 600, fontSize: "0.78rem" }}
              >
                Load Sample Resume
              </Button>
            </Box>

            <TextField
              fullWidth
              multiline
              minRows={7}
              placeholder="Paste your resume text, projects, and key skills..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              sx={{ mb: 2.5 }}
            />

            {currentMode !== "chat" && (
              <Button
                fullWidth
                variant="contained"
                disabled={loading}
                onClick={() => handleAnalyze()}
                startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <AutoAwesomeIcon />}
                sx={{
                  bgcolor: "#0f172a",
                  textTransform: "none",
                  fontWeight: 700,
                  py: 1.25,
                  borderRadius: 2,
                  boxShadow: "none",
                  "&:hover": { bgcolor: "#1e293b" },
                }}
              >
                {loading ? "Analyzing..." : "Run AI Analysis"}
              </Button>
            )}
          </Paper>

          {/* Right Panel: AI Output / Chat */}
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #e2e8f0", bgcolor: "#ffffff", minHeight: 440 }}>
            <Tabs
              value={tab}
              onChange={(_e, next) => {
                setTab(next);
                setResult(null);
              }}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                borderBottom: "1px solid #e2e8f0",
                mb: 3,
                "& .MuiTab-root": { textTransform: "none", fontWeight: 700 },
                "& .Mui-selected": { color: "#0f172a" },
                "& .MuiTabs-indicator": { bgcolor: "#0f172a" },
              }}
            >
              <Tab label="Resume Match" />
              <Tab label="Cover Letter" />
              <Tab label="Interview Prep" />
              <Tab label="AI Career Chat" />
            </Tabs>

            {currentMode === "chat" ? (
              <Box sx={{ display: "flex", flexDirection: "column", height: 380 }}>
                <Box sx={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 1.5, pr: 1, mb: 2 }}>
                  {chatMessages.map((msg, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                        maxWidth: "82%",
                        px: 2,
                        py: 1.25,
                        borderRadius: 2.5,
                        bgcolor: msg.role === "user" ? "#0f172a" : "#f1f5f9",
                        color: msg.role === "user" ? "#ffffff" : "#0f172a",
                        fontSize: "0.9rem",
                        lineHeight: 1.55,
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {msg.content}
                    </Box>
                  ))}
                  {chatLoading && (
                    <Typography sx={{ fontSize: "0.85rem", color: "#64748b" }}>Thinking...</Typography>
                  )}
                </Box>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 1.5 }}>
                  {["How can I improve my resume?", "Salary negotiation tips"].map((q) => (
                    <Chip
                      key={q}
                      label={q}
                      size="small"
                      onClick={() => handleSendChat(q)}
                      sx={{ cursor: "pointer", bgcolor: "#f8fafc", border: "1px solid #cbd5e1" }}
                    />
                  ))}
                </Box>

                <Box sx={{ display: "flex", gap: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Ask a career question..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSendChat();
                    }}
                  />
                  <Button
                    variant="contained"
                    disabled={chatLoading}
                    onClick={() => handleSendChat()}
                    sx={{ bgcolor: "#0f172a", boxShadow: "none", "&:hover": { bgcolor: "#1e293b" } }}
                  >
                    <SendIcon fontSize="small" />
                  </Button>
                </Box>
              </Box>
            ) : !result ? (
              <Box sx={{ py: 8, textAlign: "center", color: "#64748b" }}>
                <AutoAwesomeIcon sx={{ fontSize: 42, color: "#94a3b8", mb: 1 }} />
                <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>
                  Ready to assist
                </Typography>
                <Typography sx={{ fontSize: "0.9rem", mt: 0.5 }}>
                  Paste your resume on the left and click <strong>Run AI Analysis</strong>.
                </Typography>
              </Box>
            ) : (
              <Box>
                {typeof result.matchScore === "number" && (
                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.75 }}>
                      <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>Role Fit Score</Typography>
                      <Typography sx={{ fontWeight: 800, color: "#2563eb" }}>{result.matchScore}%</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={result.matchScore}
                      sx={{ height: 10, borderRadius: 5, bgcolor: "#e2e8f0", "& .MuiLinearProgress-bar": { bgcolor: "#2563eb" } }}
                    />
                    {result.summary && (
                      <Typography sx={{ mt: 1.25, fontSize: "0.9rem", color: "#334155" }}>{result.summary}</Typography>
                    )}
                  </Box>
                )}

                {(result.matchedSkills?.length > 0 || result.missingSkills?.length > 0) && (
                  <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, mb: 3 }}>
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: "0.85rem", color: "#065f46", mb: 1 }}>
                        Matched Skills
                      </Typography>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                        {(result.matchedSkills || []).map((s) => (
                          <Chip key={s} label={s} size="small" sx={{ bgcolor: "#ecfdf5", color: "#065f46", fontWeight: 600 }} />
                        ))}
                      </Box>
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: "0.85rem", color: "#991b1b", mb: 1 }}>
                        Skills to Highlight / Learn
                      </Typography>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                        {(result.missingSkills || []).map((s) => (
                          <Chip key={s} label={s} size="small" sx={{ bgcolor: "#fef2f2", color: "#991b1b", fontWeight: 600 }} />
                        ))}
                      </Box>
                    </Box>
                  </Box>
                )}

                {currentMode === "match" && Array.isArray(result.tips) && (
                  <Box>
                    <Divider sx={{ my: 2 }} />
                    <Typography sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}>
                      Recommended Resume Improvements
                    </Typography>
                    <Box component="ul" sx={{ pl: 2.5, m: 0, color: "#334155", display: "flex", flexDirection: "column", gap: 0.75 }}>
                      {result.tips.map((tip, i) => (
                        <li key={i}>
                          <Typography sx={{ fontSize: "0.9rem" }}>{tip}</Typography>
                        </li>
                      ))}
                    </Box>
                  </Box>
                )}

                {currentMode === "cover_letter" && result.coverLetter && (
                  <Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                      <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>Generated Cover Letter</Typography>
                      <Button size="small" startIcon={<ContentCopyIcon />} onClick={handleCopyCoverLetter} sx={{ textTransform: "none" }}>
                        Copy
                      </Button>
                    </Box>
                    <Paper elevation={0} sx={{ p: 2.5, bgcolor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 2 }}>
                      <Typography sx={{ fontSize: "0.92rem", color: "#1e293b", whiteSpace: "pre-wrap", lineHeight: 1.65 }}>
                        {result.coverLetter}
                      </Typography>
                    </Paper>
                  </Box>
                )}

                {currentMode === "interview_prep" && Array.isArray(result.questions) && (
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                    <Typography sx={{ fontWeight: 700, color: "#0f172a" }}>Tailored Interview Questions</Typography>
                    {result.questions.map((item, idx) => (
                      <Paper key={idx} elevation={0} sx={{ p: 2, bgcolor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 2 }}>
                        <Typography sx={{ fontWeight: 700, fontSize: "0.92rem", color: "#0f172a" }}>
                          {idx + 1}. {item.question}
                        </Typography>
                        <Typography sx={{ fontSize: "0.84rem", color: "#475569", mt: 0.5 }}>
                          <strong>Hint:</strong> {item.hint}
                        </Typography>
                      </Paper>
                    ))}
                  </Box>
                )}
              </Box>
            )}
          </Paper>
        </Box>
      </Box>

      <Footer />
    </Box>
  );
}
