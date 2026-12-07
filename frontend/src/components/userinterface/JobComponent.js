import { Avatar, Box, Paper } from "@mui/material";
import BusinessIcon from "@mui/icons-material/Business";
import { serverURL } from "../../services/api/FetchNodeServices";
import { useState } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

export default function JobComponent({ item = {} }) {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down("sm"));
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const companyName = item.companyname || "Verified Indian Enterprise";
  const rawDescription =
    item.aboutcompany ||
    item.description ||
    "Leading Indian employer actively hiring across Bengaluru, Mumbai, and Delhi NCR.";
  const displayDescription =
    rawDescription.length > 72
      ? rawDescription.substring(0, 69) + "..."
      : rawDescription;

  const logoUrl = item.logo ? `${serverURL}/images/${item.logo}` : null;
  const initial = companyName.charAt(0).toUpperCase();

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "10px" }}>
      <Paper
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        elevation={0}
        style={{
          padding: "24px 20px",
          width: matches ? 300 : 335,
          height: 245,
          borderRadius: 16,
          background: "#ffffff",
          border: `1px solid ${isHovered ? "#0f172a" : "#e2e8f0"}`,
          boxShadow: isHovered
            ? "0 18px 34px rgba(15, 23, 42, 0.1)"
            : "0 6px 18px rgba(15, 23, 42, 0.04)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transition: "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
          transform: isHovered ? "scale(1.03)" : "scale(1)",
          cursor: "pointer",
        }}
      >
        <div>
          <Box style={{ height: 50, display: "flex", alignItems: "center", marginBottom: 16 }}>
            {logoUrl && !imgError ? (
              <img
                src={logoUrl}
                onError={() => setImgError(true)}
                alt={companyName}
                style={{
                  maxHeight: 46,
                  maxWidth: 135,
                  objectFit: "contain",
                }}
              />
            ) : (
              <Avatar
                sx={{
                  bgcolor: "#0f172a",
                  color: "#ffffff",
                  fontWeight: 700,
                  width: 46,
                  height: 46,
                  fontSize: 19,
                }}
              >
                {initial || <BusinessIcon />}
              </Avatar>
            )}
          </Box>

          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "#0f172a",
              marginBottom: 8,
              lineHeight: 1.3,
            }}
          >
            {companyName.length > 26 ? companyName.substring(0, 23) + "..." : companyName}
          </div>

          <div style={{ fontSize: 13.5, color: "#64748b", lineHeight: 1.55 }}>
            {displayDescription}
          </div>
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>
          View open roles →
        </div>
      </Paper>
    </div>
  );
}
