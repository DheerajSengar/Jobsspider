import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import WorkOffOutlinedIcon from "@mui/icons-material/WorkOffOutlined";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Header from "../../components/userinterface/Header";
import Footer from "../../components/userinterface/Footer";
import PopupComponent from "../../userinterface/userlogin/PopupComponent";
import { getData, postData } from "../../services/api/FetchNodeServices";

const parseCityLabel = (cityData) => {
  if (!cityData) return "India";
  if (Array.isArray(cityData)) {
    return cityData.map((c) => c.cityname || c).filter(Boolean).join(", ") || "India";
  }
  try {
    const parsed = JSON.parse(cityData);
    if (Array.isArray(parsed)) {
      return parsed.map((c) => c.cityname || c).filter(Boolean).join(", ") || "India";
    }
    return String(parsed);
  } catch {
    return String(cityData);
  }
};

const formatSalary = (min, max) => {
  const fmt = (n) => (n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${Math.round(n / 1000)}K`);
  if (!min && !max) return "Competitive CTC";
  return `${fmt(Number(min || 0))} – ${fmt(Number(max || min || 0))} / yr`;
};

export default function MyJobsPage() {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();
  const isLoggedIn = Boolean(user?.userid);

  const [tab, setTab] = useState(0);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [popOpen, setPopOpen] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) return;
    const loadMyJobs = async () => {
      setLoading(true);
      try {
        const [appsRes, savedRes] = await Promise.all([
          getData("userinterface/user_applications"),
          getData("userinterface/fetch_saved_jobs"),
        ]);
        setAppliedJobs(appsRes?.status && Array.isArray(appsRes.data) ? appsRes.data : []);
        setSavedJobs(savedRes?.status && Array.isArray(savedRes.data) ? savedRes.data : []);
      } catch (err) {
        console.error("Failed to load user jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    loadMyJobs();
  }, [isLoggedIn]);

  const handleUnsave = async (jobid) => {
    const res = await postData("userinterface/save_job", { jobid });
    if (res?.status && res.saved === false) {
      setSavedJobs((prev) => prev.filter((item) => Number(item.jobid) !== Number(jobid)));
      Swal.fire({
        icon: "success",
        title: "Removed",
        text: "Job removed from your saved list.",
        timer: 1300,
        showConfirmButton: false,
      });
    }
  };

  const activeList = tab === 0 ? appliedJobs : savedJobs;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Header />

      <Box sx={{ flex: 1, width: "100%", maxWidth: 960, mx: "auto", px: { xs: 2, md: 4 }, py: 5 }}>
        <Typography sx={{ fontWeight: 800, fontSize: { xs: "1.6rem", md: "2rem" }, color: "#0f172a" }}>
          My Jobs
        </Typography>
        <Typography sx={{ color: "#64748b", mt: 0.5, mb: 3 }}>
          Track your submitted applications and bookmarked opportunities.
        </Typography>

        {!isLoggedIn ? (
          <Paper
            elevation={0}
            sx={{ p: 5, textAlign: "center", borderRadius: 3, border: "1px solid #e2e8f0", bgcolor: "#ffffff" }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: "1.15rem", color: "#0f172a" }}>
              Sign in to view your applied and saved jobs
            </Typography>
            <Typography sx={{ color: "#64748b", mt: 1, mb: 3, fontSize: "0.9rem" }}>
              Your job applications and bookmarks are synced with your candidate account.
            </Typography>
            <Button
              variant="contained"
              onClick={() => setPopOpen(true)}
              sx={{
                bgcolor: "#0f172a",
                textTransform: "none",
                fontWeight: 700,
                px: 3,
                py: 1.1,
                borderRadius: 2,
                boxShadow: "none",
                "&:hover": { bgcolor: "#1e293b" },
              }}
            >
              Sign In / Sign Up
            </Button>
          </Paper>
        ) : (
          <>
            <Paper
              elevation={0}
              sx={{ mb: 3, borderRadius: 2.5, border: "1px solid #e2e8f0", bgcolor: "#ffffff", px: 1 }}
            >
              <Tabs
                value={tab}
                onChange={(_e, next) => setTab(next)}
                sx={{
                  "& .MuiTab-root": { textTransform: "none", fontWeight: 700, fontSize: "0.95rem" },
                  "& .Mui-selected": { color: "#0f172a" },
                  "& .MuiTabs-indicator": { bgcolor: "#0f172a" },
                }}
              >
                <Tab
                  icon={<CheckCircleOutlineIcon sx={{ fontSize: 18 }} />}
                  iconPosition="start"
                  label={`Applied Jobs (${appliedJobs.length})`}
                />
                <Tab
                  icon={<BookmarkIcon sx={{ fontSize: 18 }} />}
                  iconPosition="start"
                  label={`Saved Jobs (${savedJobs.length})`}
                />
              </Tabs>
            </Paper>

            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                <CircularProgress sx={{ color: "#0f172a" }} />
              </Box>
            ) : activeList.length === 0 ? (
              <Paper
                elevation={0}
                sx={{
                  p: 5,
                  textAlign: "center",
                  borderRadius: 3,
                  border: "1px dashed #cbd5e1",
                  bgcolor: "#ffffff",
                }}
              >
                <WorkOffOutlinedIcon sx={{ fontSize: 48, color: "#94a3b8", mb: 1.5 }} />
                <Typography sx={{ fontWeight: 700, fontSize: "1.1rem", color: "#0f172a" }}>
                  {tab === 0 ? "No applications yet" : "No saved jobs yet"}
                </Typography>
                <Typography sx={{ color: "#64748b", mt: 0.75, mb: 3, fontSize: "0.9rem" }}>
                  {tab === 0
                    ? "Browse open roles and submit your first application."
                    : "Bookmark roles you like while browsing so you can revisit them anytime."}
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => navigate("/searchjobs")}
                  sx={{
                    bgcolor: "#0f172a",
                    textTransform: "none",
                    fontWeight: 700,
                    px: 3,
                    borderRadius: 2,
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#1e293b" },
                  }}
                >
                  Browse Jobs
                </Button>
              </Paper>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {activeList.map((job, idx) => (
                  <Paper
                    key={job.applicationid || job.jobid || idx}
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: 3,
                      border: "1px solid #e2e8f0",
                      bgcolor: "#ffffff",
                      display: "flex",
                      flexDirection: { xs: "column", sm: "row" },
                      alignItems: { xs: "flex-start", sm: "center" },
                      justifyContent: "space-between",
                      gap: 2,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                      <Avatar
                        sx={{
                          width: 48,
                          height: 48,
                          bgcolor: "#0f172a",
                          color: "#ffffff",
                          fontWeight: 700,
                          borderRadius: 2.5,
                        }}
                      >
                        {(job.companyname || "J").charAt(0).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: "1.05rem", color: "#0f172a" }}>
                          {job.jobtype || "Job Opportunity"}
                        </Typography>
                        <Typography sx={{ fontSize: "0.88rem", fontWeight: 600, color: "#475569" }}>
                          {job.companyname || "Verified Employer"}
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
                          <Chip
                            size="small"
                            icon={<LocationOnOutlinedIcon sx={{ fontSize: 15 }} />}
                            label={parseCityLabel(job.worklocationcity)}
                            sx={{ bgcolor: "#f1f5f9", color: "#334155", fontWeight: 600 }}
                          />
                          <Chip
                            size="small"
                            icon={<PaymentsOutlinedIcon sx={{ fontSize: 15 }} />}
                            label={formatSalary(job.minsalary, job.maxsalary)}
                            sx={{ bgcolor: "#f1f5f9", color: "#334155", fontWeight: 600 }}
                          />
                          {tab === 0 && job.applied_at && (
                            <Chip
                              size="small"
                              label={`Applied ${new Date(job.applied_at).toLocaleDateString()}`}
                              sx={{ bgcolor: "#ecfdf5", color: "#065f46", fontWeight: 600 }}
                            />
                          )}
                        </Box>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, alignSelf: { xs: "flex-end", sm: "center" } }}>
                      {tab === 1 && (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<DeleteOutlineIcon />}
                          onClick={() => handleUnsave(job.jobid)}
                          sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            borderColor: "#fecaca",
                            color: "#dc2626",
                            borderRadius: 2,
                            "&:hover": { bgcolor: "#fef2f2", borderColor: "#dc2626" },
                          }}
                        >
                          Remove
                        </Button>
                      )}
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => navigate(`/job/${job.jobid}`)}
                        sx={{
                          bgcolor: "#0f172a",
                          textTransform: "none",
                          fontWeight: 700,
                          borderRadius: 2,
                          px: 2,
                          boxShadow: "none",
                          "&:hover": { bgcolor: "#1e293b" },
                        }}
                      >
                        View Job
                      </Button>
                    </Box>
                  </Paper>
                ))}
              </Box>
            )}
          </>
        )}
      </Box>

      <PopupComponent open={popOpen} setClose={setPopOpen} />
      <Footer />
    </Box>
  );
}
