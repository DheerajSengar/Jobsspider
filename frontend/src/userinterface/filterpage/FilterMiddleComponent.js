import React from "react";
import { Avatar, Box, Chip, Paper, Typography } from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import WorkOffOutlinedIcon from "@mui/icons-material/WorkOffOutlined";
import { useNavigate } from "react-router-dom";

export default function MiddleFilterComponent({ jobData = [] }) {
  const navigate = useNavigate();

  const parseCities = (cityData) => {
    if (!cityData) return [];
    if (Array.isArray(cityData)) return cityData;
    try {
      const parsed = JSON.parse(cityData);
      if (Array.isArray(parsed)) return parsed;
      return [{ cityname: String(parsed) }];
    } catch {
      return [{ cityname: String(cityData) }];
    }
  };

  const handleNextPage = (job) => {
    if (job.jobid) {
      navigate(`/job/${job.jobid}`);
    } else {
      const queryString = new URLSearchParams({
        ...job,
        worklocationcity:
          typeof job.worklocationcity === "object"
            ? JSON.stringify(job.worklocationcity)
            : job.worklocationcity || "",
      }).toString();
      navigate(`/showjobscards?${queryString}`);
    }
  };

  const formatSalary = (min, max) => {
    const fmt = (n) => (n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${Math.round(n / 1000)}K`);
    if (!min && !max) return "Competitive CTC";
    return `${fmt(Number(min || 0))} – ${fmt(Number(max || min || 0))} / yr`;
  };

  if (!jobData || jobData.length === 0) {
    return (
      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, sm: 6 },
          textAlign: "center",
          borderRadius: 3,
          bgcolor: "#ffffff",
          border: "1px dashed #cbd5e1",
        }}
      >
        <WorkOffOutlinedIcon sx={{ fontSize: 52, color: "#94a3b8", mb: 1.5 }} />
        <Typography sx={{ fontWeight: 700, fontSize: "1.15rem", color: "#0f172a" }}>
          No jobs found matching your filters
        </Typography>
        <Typography sx={{ color: "#64748b", mt: 1, fontSize: "0.9rem" }}>
          Try adjusting your experience level, city, or keyword.
        </Typography>
      </Paper>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {jobData.map((job, idx) => {
        const cities = parseCities(job.worklocationcity);
        const cityLabel = cities.map((c) => c.cityname).filter(Boolean).join(", ") || "India";
        const initial = (job.companyname || "J").charAt(0).toUpperCase();

        return (
          <Paper
            key={job.jobid || idx}
            elevation={0}
            onClick={() => handleNextPage(job)}
            sx={{
              bgcolor: "#ffffff",
              p: 2.5,
              borderRadius: 3,
              cursor: "pointer",
              border: "1px solid #e2e8f0",
              transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
              "&:hover": {
                transform: "scale(1.015)",
                borderColor: "#0f172a",
                boxShadow: "0 14px 28px rgba(15, 23, 42, 0.08)",
              },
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
                  fontSize: "1.1rem",
                  borderRadius: 2.5,
                }}
              >
                {initial}
              </Avatar>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "1.05rem", color: "#0f172a" }}>
                    {job.jobtype || `${job.categoryname || ""} ${job.subcategoryname || ""}`}
                  </Typography>
                  <KeyboardArrowRightIcon sx={{ color: "#64748b" }} />
                </Box>

                <Typography sx={{ fontSize: "0.86rem", fontWeight: 600, color: "#475569", mt: 0.25 }}>
                  {job.companyname || "Verified Employer"}
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 1.5, color: "#475569", fontSize: "0.82rem" }}>
                  <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                    <LocationOnOutlinedIcon sx={{ fontSize: 16 }} />
                    <span>{cityLabel}</span>
                  </Box>
                  <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                    <PaymentsOutlinedIcon sx={{ fontSize: 16 }} />
                    <span>{formatSalary(job.minsalary, job.maxsalary)}</span>
                  </Box>
                  <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                    <WorkOutlineOutlinedIcon sx={{ fontSize: 16 }} />
                    <span>{job.experience || "0-2"} yrs</span>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: 1.5 }}>
                  {(job.skills || "")
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .slice(0, 4)
                    .map((sk) => (
                      <Chip
                        key={sk}
                        label={sk}
                        size="small"
                        sx={{
                          height: 22,
                          fontSize: "0.72rem",
                          bgcolor: "#f1f5f9",
                          color: "#0f172a",
                          fontWeight: 600,
                        }}
                      />
                    ))}
                </Box>
              </Box>
            </Box>
          </Paper>
        );
      })}
    </Box>
  );
}
