import { Box, Chip, Paper, Stack, Typography } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import DownloadForOfflineOutlinedIcon from "@mui/icons-material/DownloadForOfflineOutlined";
import StarOutlineIcon from "@mui/icons-material/StarOutline";

export default function DownloadJobsSpider() {
  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 1120,
        mx: "auto",
        borderRadius: 3.5,
        p: { xs: 3.5, md: 6 },
        bgcolor: "#0f172a",
        color: "#ffffff",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
        gap: 4,
        transition: "transform 0.35s ease, box-shadow 0.35s ease",
        "&:hover": {
          transform: "scale(1.015)",
          boxShadow: "0 20px 44px rgba(15, 23, 42, 0.18)",
        },
      }}
    >
      <Box sx={{ maxWidth: 560 }}>
        <Chip
          label="MOBILE APP"
          size="small"
          sx={{
            bgcolor: "rgba(255, 255, 255, 0.1)",
            color: "#e2e8f0",
            fontWeight: 700,
            letterSpacing: 1,
            mb: 2,
          }}
        />

        <Typography
          sx={{
            fontSize: { xs: "1.75rem", md: "2.35rem" },
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: "-0.025em",
          }}
        >
          Download the JobsSpider app
        </Typography>

        <Stack spacing={1.25} sx={{ mt: 2.5 }}>
          {[
            "Unlimited one-tap applications across India",
            "Direct calls & alerts from verified HRs",
            "Real-time interview & application tracking",
          ].map((point) => (
            <Box key={point} sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
              <CheckCircleOutlineIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
              <Typography sx={{ color: "#e2e8f0", fontSize: "0.95rem", fontWeight: 500 }}>
                {point}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>

      <Stack direction={{ xs: "row", sm: "row" }} spacing={2} sx={{ flexWrap: "wrap", rowGap: 2 }}>
        <Box
          sx={{
            px: 3,
            py: 2,
            borderRadius: 2.5,
            bgcolor: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.14)",
            minWidth: 160,
          }}
        >
          <StarOutlineIcon sx={{ color: "#e2e8f0", fontSize: 22 }} />
          <Typography sx={{ fontWeight: 800, fontSize: "1.4rem", mt: 0.75 }}>4.8 ★</Typography>
          <Typography sx={{ fontSize: "0.78rem", color: "#94a3b8" }}>5L+ verified reviews</Typography>
        </Box>

        <Box
          sx={{
            px: 3,
            py: 2,
            borderRadius: 2.5,
            bgcolor: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.14)",
            minWidth: 160,
          }}
        >
          <DownloadForOfflineOutlinedIcon sx={{ color: "#e2e8f0", fontSize: 22 }} />
          <Typography sx={{ fontWeight: 800, fontSize: "1.4rem", mt: 0.75 }}>1 Cr+</Typography>
          <Typography sx={{ fontSize: "0.78rem", color: "#94a3b8" }}>App downloads</Typography>
        </Box>
      </Stack>
    </Paper>
  );
}
