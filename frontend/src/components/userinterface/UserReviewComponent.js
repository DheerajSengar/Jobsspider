import { Box, Rating, Stack, Typography } from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import ReviewScroll from "./ReviewScroll";

export default function UserReviewComponent() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down("sm"));

  const user_review = [
    {
      userreviewid: 1,
      username: "Pranita Sapre",
      role: "Product Analyst · Pune, Maharashtra",
      userrating: 5,
      userreview:
        "Thanks JobsSpider for helping me find my role in Pune without any hassle. Whether you are a fresher or an experienced specialist, verified openings here are easy to discover.",
    },
    {
      userreviewid: 2,
      username: "Vikram Malhotra",
      role: "Operations Lead · Bengaluru, Karnataka",
      userrating: 4.5,
      userreview:
        "Direct HR connect saved me weeks of waiting. I received an interview call from a Bengaluru tech firm within 48 hours of completing my profile.",
    },
    {
      userreviewid: 3,
      username: "Meera Nair",
      role: "UX Designer · Kochi, Kerala",
      userrating: 5,
      userreview:
        "Transparent CTC ranges and accurate role descriptions made all the difference. I recommend JobsSpider to every friend looking for their next move.",
    },
    {
      userreviewid: 4,
      username: "Siddharth Shivhare",
      role: "Full-Stack Developer · Noida, UP",
      userrating: 4.5,
      userreview:
        "The skill filters matched me with Noida startups actively hiring engineers. The application tracker kept me informed at every interview round.",
    },
    {
      userreviewid: 5,
      username: "Anjali Saxena",
      role: "Growth Manager · Mumbai, Maharashtra",
      userrating: 4.5,
      userreview:
        "Clean interface, genuine Indian employers, and zero spam. I transitioned into a senior role in Mumbai in just three weeks.",
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: matches ? "column" : "row",
        bgcolor: "#f8fafc",
        borderTop: "1px solid #e2e8f0",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <Box
        sx={{
          width: matches ? "100%" : "32%",
          minHeight: matches ? 280 : 450,
          bgcolor: "#0f172a",
          p: { xs: 4, md: 6 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <FormatQuoteIcon sx={{ fontSize: 56, color: "#94a3b8" }} />
          <Typography
            sx={{
              fontSize: { xs: "1.55rem", md: "2rem" },
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.3,
              mt: 2,
            }}
          >
            Trusted by 5 crore+ job seekers across India
          </Typography>
        </Box>

        <Box sx={{ mt: 4 }}>
          <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, color: "#cbd5e1", mb: 1 }}>
            Play Store Ratings
          </Typography>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Rating
              name="half-rating-read"
              defaultValue={4.8}
              precision={0.5}
              readOnly
              sx={{
                "& .MuiRating-iconFilled": { color: "#f59e0b" },
                "& .MuiRating-iconEmpty": { color: "rgba(255, 255, 255, 0.25)" },
              }}
            />
            <Typography sx={{ fontWeight: 700, color: "#ffffff", fontSize: "0.95rem" }}>
              4.8 / 5
            </Typography>
          </Stack>
        </Box>
      </Box>

      <Box
        sx={{
          width: matches ? "100%" : "68%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: { xs: 2, md: 5 },
        }}
      >
        <ReviewScroll data={user_review} />
      </Box>
    </Box>
  );
}
