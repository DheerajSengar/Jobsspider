import { Box, Button, Chip, Paper, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

export default function GetResumeHelp() {
  const navigate = useNavigate();

  return (
    <Box sx={{ width: "100%", maxWidth: 1120, mx: "auto" }}>
      <Paper
        elevation={0}
        sx={{
          borderRadius: 3.5,
          p: { xs: 3.5, md: 6 },
          bgcolor: "#ffffff",
          border: "1px solid #e2e8f0",
          textAlign: "center",
          transition: "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
          "&:hover": {
            transform: "scale(1.015)",
            borderColor: "#0f172a",
            boxShadow: "0 16px 36px rgba(15, 23, 42, 0.07)",
          },
        }}
      >
        <Chip
          label="CAREER SERVICES"
          size="small"
          sx={{
            bgcolor: "#f1f5f9",
            color: "#0f172a",
            fontWeight: 700,
            letterSpacing: 1,
            mb: 2,
          }}
        />

        <Typography
          sx={{
            fontSize: { xs: "1.6rem", md: "2.1rem" },
            fontWeight: 800,
            color: "#0f172a",
            lineHeight: 1.25,
            letterSpacing: "-0.02em",
            maxWidth: 640,
            mx: "auto",
          }}
        >
          Stand out to Indian recruiters with an expert resume review
        </Typography>

        <Typography
          sx={{
            mt: 1.5,
            fontSize: { xs: "0.95rem", md: "1.02rem" },
            color: "#475569",
            lineHeight: 1.65,
            maxWidth: 560,
            mx: "auto",
          }}
        >
          Connect with an industry mentor who understands Indian hiring standards across IT, finance, and operations.
        </Typography>

        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={() => navigate("/searchjobs")}
          sx={{
            mt: 3.5,
            px: 4,
            py: 1.4,
            borderRadius: 2.5,
            textTransform: "none",
            fontWeight: 700,
            fontSize: "0.95rem",
            bgcolor: "#0f172a",
            "&:hover": { bgcolor: "#1e293b" },
          }}
        >
          Get Resume Help
        </Button>
      </Paper>
    </Box>
  );
}
