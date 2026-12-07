import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { Box, Button, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useNavigate } from "react-router-dom";

export default function PopupComponent({ open, setClose }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const matches = useMediaQuery(theme.breakpoints.down("sm"));

  const handleClose = () => setClose(false);
  const handleNext = () => {
    setClose(false);
    navigate("/readynextpage");
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3.5,
          overflow: "hidden",
          border: "1px solid #e2e8f0",
        },
      }}
    >
      <IconButton
        aria-label="close"
        onClick={handleClose}
        sx={{ position: "absolute", right: 10, top: 10, color: "#475569", zIndex: 2 }}
      >
        <CloseIcon />
      </IconButton>

      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "0.9fr 1.1fr" } }}>
          {/* Left Side */}
          <Box
            sx={{
              bgcolor: "#0f172a",
              color: "#ffffff",
              p: { xs: 3, sm: 4 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography sx={{ fontWeight: 800, fontSize: "1.25rem", lineHeight: 1.3 }}>
              One account, better opportunities.
            </Typography>

            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mt: 3, display: "flex", flexDirection: "column", gap: 1.5 }}>
              {[
                "Verified Indian employers",
                "One-click job applications",
                "Track application status",
                "Single candidate profile",
              ].map((item) => (
                <Box component="li" key={item} sx={{ display: "flex", alignItems: "center", gap: 1, fontSize: "0.86rem", color: "#cbd5e1" }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 17, color: "#ffffff" }} />
                  <span>{item}</span>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Right Side */}
          <Box
            sx={{
              bgcolor: "#ffffff",
              p: { xs: 3, sm: 4 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", color: "#0f172a", letterSpacing: "-0.02em" }}>
              JobsSpider
            </Typography>
            <Typography sx={{ mt: 1.5, fontSize: "0.95rem", fontWeight: 600, color: "#334155", lineHeight: 1.5 }}>
              Sign in or create your candidate account to apply for jobs across India.
            </Typography>
            <Typography sx={{ mt: 1, fontSize: "0.8rem", color: "#64748b", lineHeight: 1.5 }}>
              Continue with Google, email, or your 10-digit mobile number.
            </Typography>

            <Button
              variant="contained"
              fullWidth
              onClick={handleNext}
              sx={{
                mt: 3.5,
                py: 1.35,
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                bgcolor: "#0f172a",
                boxShadow: "none",
                "&:hover": { bgcolor: "#1e293b", boxShadow: "none" },
              }}
            >
              {matches ? "Continue" : "Continue to Sign In / Sign Up"}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
