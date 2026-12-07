import { Box, Button, Paper, Typography } from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import BusinessIcon from "@mui/icons-material/Business";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function JobSeeker() {
  const navigate = useNavigate();
  const location = useSelector((state) => state.user);
  const status = location?.status;

  const handleJobSeeker = () => {
    if (status === "Mobile") navigate("/mobileotp");
    else navigate("/emailverify");
  };

  const handleEmployer = () => {
    navigate("/companylogin");
  };

  return (
    <Box
      sx={{
        bgcolor: "#f8fafc",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 4,
      }}
    >
      <Typography
        onClick={() => navigate("/")}
        sx={{
          fontWeight: 800,
          fontSize: "1.6rem",
          color: "#0f172a",
          cursor: "pointer",
          mb: 3,
          letterSpacing: "-0.02em",
        }}
      >
        JobsSpider
      </Typography>

      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 440,
          p: { xs: 3, sm: 4.5 },
          borderRadius: 3.5,
          bgcolor: "#ffffff",
          border: "1px solid #e2e8f0",
          boxShadow: "0 16px 36px rgba(15, 23, 42, 0.06)",
          textAlign: "center",
        }}
      >
        <Typography sx={{ fontWeight: 800, fontSize: "1.6rem", color: "#0f172a" }}>
          Welcome
        </Typography>
        <Typography sx={{ mt: 1, fontSize: "0.95rem", fontWeight: 600, color: "#334155" }}>
          Ready to take the next step?
        </Typography>
        <Typography sx={{ mt: 0.75, mb: 3.5, fontSize: "0.85rem", color: "#64748b" }}>
          Choose how you want to continue with JobsSpider.
        </Typography>

        <Button
          fullWidth
          variant="contained"
          startIcon={<PersonOutlineIcon />}
          onClick={handleJobSeeker}
          sx={{
            mb: 1.5,
            py: 1.4,
            borderRadius: 2.5,
            textTransform: "none",
            fontWeight: 700,
            fontSize: "0.95rem",
            bgcolor: "#0f172a",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1e293b", boxShadow: "none" },
          }}
        >
          Continue as Jobseeker
        </Button>

        <Button
          fullWidth
          variant="outlined"
          startIcon={<BusinessIcon />}
          onClick={handleEmployer}
          sx={{
            py: 1.4,
            borderRadius: 2.5,
            textTransform: "none",
            fontWeight: 700,
            fontSize: "0.95rem",
            borderColor: "#cbd5e1",
            color: "#0f172a",
            "&:hover": { borderColor: "#0f172a", bgcolor: "#f8fafc" },
          }}
        >
          Continue as Employer
        </Button>
      </Paper>
    </Box>
  );
}
