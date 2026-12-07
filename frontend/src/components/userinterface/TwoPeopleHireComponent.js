import { Box, Button, Chip, Paper, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

export default function TwoPeopleHireComponent() {
  const navigate = useNavigate();

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 1120,
        mx: "auto",
        borderRadius: 3.5,
        p: { xs: 3.5, md: 6 },
        bgcolor: "#f8fafc",
        border: "1px solid #e2e8f0",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
        gap: 4,
        transition: "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
        "&:hover": {
          transform: "scale(1.015)",
          borderColor: "#0f172a",
          boxShadow: "0 16px 36px rgba(15, 23, 42, 0.07)",
        },
      }}
    >
      <Box sx={{ maxWidth: 620 }}>
        <Chip
          label="FOR INDIAN EMPLOYERS"
          size="small"
          sx={{
            bgcolor: "#ffffff",
            border: "1px solid #e2e8f0",
            color: "#0f172a",
            fontWeight: 700,
            letterSpacing: 1,
            mb: 2,
          }}
        />

        <Typography
          sx={{
            color: "#0f172a",
            fontSize: { xs: "1.75rem", md: "2.35rem" },
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: "-0.025em",
          }}
        >
          Hire verified talent across India
        </Typography>

        <Typography
          sx={{
            mt: 1.5,
            fontSize: { xs: "0.95rem", md: "1.02rem" },
            color: "#475569",
            lineHeight: 1.65,
          }}
        >
          Reach over 5 crore candidates across Bengaluru, Delhi NCR, Mumbai, Pune, and Hyderabad ready for interviews.
        </Typography>
      </Box>

      <Button
        variant="contained"
        endIcon={<ArrowForwardIcon />}
        onClick={() => navigate("/companylogin")}
        sx={{
          px: 4,
          py: 1.5,
          borderRadius: 2.5,
          textTransform: "none",
          fontWeight: 700,
          fontSize: "0.95rem",
          bgcolor: "#0f172a",
          flexShrink: 0,
          "&:hover": { bgcolor: "#1e293b" },
        }}
      >
        Post a job now
      </Button>
    </Paper>
  );
}
