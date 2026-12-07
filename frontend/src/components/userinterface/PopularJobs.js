import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useNavigate } from "react-router-dom";

const POPULAR_ROLES = [
  "Full Stack Developer", "MERN Stack Developer", "Frontend Developer",
  "Backend Developer", "AI / LLM Engineer", "Data Analyst",
  "UI/UX Designer", "Digital Marketing", "Sales Executive",
  "HR Executive", "Accountant", "Senior Accountant",
];

export default function PopularJobs() {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();
  const visible = showAll ? POPULAR_ROLES : POPULAR_ROLES.slice(0, 9);

  return (
    <Box sx={{ maxWidth: 1120, mx: "auto", px: { xs: 2, md: 4 }, py: 4 }}>
      <Typography sx={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", mb: 2 }}>
        Popular Jobs
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)" },
          gap: 1.25,
        }}
      >
        {visible.map((role) => (
          <Typography
            key={role}
            onClick={() => navigate(`/searchjobs?keyword=${encodeURIComponent(role)}`)}
            sx={{
              fontSize: "0.88rem",
              color: "#475569",
              cursor: "pointer",
              "&:hover": { color: "#0f172a", textDecoration: "underline" },
            }}
          >
            {role}
          </Typography>
        ))}
      </Box>

      <Button
        onClick={() => setShowAll((prev) => !prev)}
        endIcon={showAll ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
        sx={{
          mt: 2,
          px: 0,
          textTransform: "none",
          fontWeight: 700,
          fontSize: "0.86rem",
          color: "#0f172a",
          "&:hover": { bgcolor: "transparent", textDecoration: "underline" },
        }}
      >
        {showAll ? "Show less" : "View more"}
      </Button>
    </Box>
  );
}
