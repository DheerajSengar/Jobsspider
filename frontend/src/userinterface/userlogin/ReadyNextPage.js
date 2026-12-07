import { TextField, Button, Divider, Box, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { postData, generateOtp } from "../../services/api/FetchNodeServices";
import { useDispatch } from "react-redux";
import PasswordOtp from "./PasswordOtp";
import { GoogleLogin } from "@react-oauth/google";
import Swal from "sweetalert2";

const hasGoogleClient = Boolean(process.env.REACT_APP_GOOGLE_CLIENT_ID);

export default function ReadyNextPage() {
  const [emailMobile, setEmailMobile] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleNext = async () => {
    if (!emailMobile.trim()) {
      Swal.fire("Input Required", "Please enter your email address or mobile number.", "warning");
      return;
    }

    setLoading(true);
    const result = await postData("userinterface/check_account", { emailMobile: emailMobile.trim() });
    setLoading(false);

    const isEmail = emailMobile.includes("@");
    const status = isEmail ? "Email" : "Mobile";

    if (result.status) {
      dispatch({
        type: "ADD_USER",
        payload: { status, emailMobile: emailMobile.trim(), ot: "", loginstatus: "already exist" },
      });
      setOpen(true);
    } else {
      const ot = generateOtp();
      dispatch({
        type: "ADD_USER",
        payload: { status, emailMobile: emailMobile.trim(), ot, loginstatus: "first time" },
      });
      navigate("/jobseeker");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await postData("userinterface/google_login", {
        credential: credentialResponse.credential,
      });
      if (res.status && res.data) {
        dispatch({ type: "ADD_USER", payload: res.data, token: res.token });
        Swal.fire({
          icon: "success",
          title: "Google Login Successful",
          text: `Welcome, ${res.data.username || res.data.emailaddress}`,
          timer: 1500,
          showConfirmButton: false,
        });
        navigate("/");
      } else {
        Swal.fire("Login Failed", res.message || "Google authentication failed.", "error");
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Google Login Service encountered an error.", "error");
    }
  };

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", px: 2, py: 5 }}>
      <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
        <Typography
          onClick={() => navigate("/")}
          sx={{ fontWeight: 800, fontSize: "1.6rem", color: "#0f172a", cursor: "pointer", letterSpacing: "-0.02em" }}
        >
          JobsSpider
        </Typography>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Paper
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 440,
            p: { xs: 3, sm: 4 },
            borderRadius: 3.5,
            bgcolor: "#ffffff",
            border: "1px solid #e2e8f0",
            boxShadow: "0 16px 36px rgba(15, 23, 42, 0.06)",
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: "1.45rem", color: "#0f172a" }}>
            Ready to take the next step?
          </Typography>
          <Typography sx={{ mt: 0.75, fontSize: "0.92rem", fontWeight: 600, color: "#334155" }}>
            Create an account or sign in.
          </Typography>
          <Typography sx={{ mt: 0.75, mb: 3, fontSize: "0.78rem", color: "#64748b", lineHeight: 1.5 }}>
            By creating an account or signing in, you agree to JobsSpider&apos;s Terms and Privacy policy.
          </Typography>

          {hasGoogleClient ? (
            <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => Swal.fire("Error", "Google Sign-In was unsuccessful", "error")}
                theme="outline"
                size="large"
                width="100%"
              />
            </Box>
          ) : (
            <Button
              fullWidth
              variant="outlined"
              onClick={() =>
                Swal.fire(
                  "Google Sign-In Setup",
                  "Set REACT_APP_GOOGLE_CLIENT_ID in frontend/.env and GOOGLE_CLIENT_ID in backend/.env to enable Google OAuth.",
                  "info"
                )
              }
              sx={{
                mb: 2,
                py: 1.25,
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 600,
                borderColor: "#cbd5e1",
                color: "#0f172a",
                "&:hover": { borderColor: "#0f172a", bgcolor: "#f8fafc" },
              }}
            >
              Continue with Google
            </Button>
          )}

          <Divider sx={{ my: 2.5, color: "#64748b", fontSize: "0.8rem" }}>OR</Divider>

          <Typography sx={{ fontWeight: 700, fontSize: "0.85rem", color: "#0f172a", mb: 0.5 }}>
            Email address or mobile number *
          </Typography>
          <Typography sx={{ fontSize: "0.76rem", color: "#64748b", mb: 1.5 }}>
            Enter your email or 10-digit Indian mobile number.
          </Typography>

          <TextField
            placeholder="you@example.com or 9876543210"
            fullWidth
            size="small"
            value={emailMobile}
            onChange={(e) => setEmailMobile(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleNext();
            }}
            sx={{ mb: 2.5 }}
          />

          <Button
            fullWidth
            variant="contained"
            disabled={loading}
            onClick={handleNext}
            sx={{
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
            {loading ? "Checking..." : "Continue"}
          </Button>
        </Paper>
      </Box>

      <PasswordOtp open={open} setOpen={setOpen} />
    </Box>
  );
}
