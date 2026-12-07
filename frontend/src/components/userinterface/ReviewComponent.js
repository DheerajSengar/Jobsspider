import { Avatar, Box, Chip, Paper, Rating, Typography } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

export default function ReviewComponent({ item }) {
  const initials = (item.username || "U")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Box sx={{ py: 2, px: 1.5, display: "flex", justifyContent: "center" }}>
      <Paper
        elevation={0}
        sx={{
          width: { xs: 300, sm: 380 },
          minHeight: 240,
          bgcolor: "#ffffff",
          borderRadius: 3,
          p: 3,
          border: "1px solid #e2e8f0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transition: "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
          "&:hover": {
            transform: "scale(1.03)",
            borderColor: "#0f172a",
            boxShadow: "0 14px 30px rgba(15, 23, 42, 0.08)",
          },
        }}
      >
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.75 }}>
            <Avatar
              sx={{
                width: 46,
                height: 46,
                bgcolor: "#0f172a",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "0.95rem",
              }}
            >
              {initials}
            </Avatar>

            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                <Typography sx={{ fontWeight: 700, fontSize: "0.98rem", color: "#0f172a" }}>
                  {item.username}
                </Typography>
                <Chip
                  icon={<CheckCircleOutlineIcon sx={{ fontSize: "13px !important", color: "#0f172a !important" }} />}
                  label="PLACED"
                  size="small"
                  sx={{
                    height: 20,
                    bgcolor: "#f1f5f9",
                    color: "#0f172a",
                    fontWeight: 700,
                    fontSize: "0.64rem",
                    letterSpacing: 0.4,
                  }}
                />
              </Box>
              {item.role && (
                <Typography sx={{ fontSize: "0.75rem", color: "#64748b", mt: 0.25 }}>
                  {item.role}
                </Typography>
              )}
            </Box>
          </Box>

          <Typography
            sx={{
              mt: 2.5,
              fontSize: "0.9rem",
              lineHeight: 1.65,
              color: "#334155",
            }}
          >
            &ldquo;{item.userreview}&rdquo;
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mt: 2.5, pt: 2, borderTop: "1px solid #f1f5f9" }}>
          <Rating
            name="half-rating-read"
            value={item.userrating}
            precision={0.5}
            readOnly
            size="small"
            sx={{ "& .MuiRating-iconFilled": { color: "#0f172a" } }}
          />
          <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: "#0f172a" }}>
            {item.userrating}
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
