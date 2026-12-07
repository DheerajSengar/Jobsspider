import { Box, Divider, IconButton, Stack, Typography } from "@mui/material";
import FacebookSharpIcon from "@mui/icons-material/FacebookSharp";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <Box component="footer" sx={{ bgcolor: "#0f172a", color: "#ffffff", mt: 4 }}>
      <Box sx={{ maxWidth: 1120, mx: "auto", px: { xs: 2, md: 4 }, py: 5 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 3,
          }}
        >
          <Box>
            <Typography
              onClick={() => navigate("/")}
              sx={{
                fontWeight: 800,
                fontSize: "1.45rem",
                color: "#ffffff",
                cursor: "pointer",
                letterSpacing: "-0.02em",
              }}
            >
              JobsSpider
            </Typography>
            <Typography sx={{ fontSize: "0.84rem", color: "#94a3b8", mt: 0.5 }}>
              Trusted career marketplace across India.
            </Typography>
          </Box>

          <Box>
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#cbd5e1", mb: 1 }}>
              Follow us
            </Typography>
            <Stack direction="row" spacing={1}>
              {[
                { Icon: LinkedInIcon, label: "LinkedIn" },
                { Icon: TwitterIcon, label: "Twitter" },
                { Icon: InstagramIcon, label: "Instagram" },
                { Icon: FacebookSharpIcon, label: "Facebook" },
                { Icon: YouTubeIcon, label: "YouTube" },
              ].map(({ Icon, label }) => (
                <IconButton
                  key={label}
                  aria-label={label}
                  size="small"
                  sx={{
                    color: "#cbd5e1",
                    border: "1px solid rgba(255,255,255,0.14)",
                    "&:hover": { color: "#ffffff", borderColor: "#ffffff" },
                  }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Box>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.12)", my: 3.5 }} />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 1.5,
            fontSize: "0.8rem",
            color: "#94a3b8",
          }}
        >
          <Typography sx={{ fontSize: "0.8rem", color: "#94a3b8" }}>
            © 2026 JobsSpider · All rights reserved
          </Typography>
          <Stack direction="row" spacing={3}>
            <Typography sx={{ fontSize: "0.8rem", color: "#cbd5e1", cursor: "pointer" }}>
              Privacy Policy
            </Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "#cbd5e1", cursor: "pointer" }}>
              Terms &amp; Conditions
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
