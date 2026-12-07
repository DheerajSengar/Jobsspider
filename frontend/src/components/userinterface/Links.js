import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Links() {
  const navigate = useNavigate();

  const columns = [
    {
      title: "Platform",
      items: [
        { label: "Browse All Jobs", path: "/searchjobs" },
        { label: "Employer / Admin Login", path: "/companylogin" },
        { label: "Candidate Sign In", path: "/readynextpage" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", path: "/" },
        { label: "User Terms & Conditions", path: "/" },
        { label: "Employer Terms of Service", path: "/" },
      ],
    },
    {
      title: "Resources",
      items: [
        { label: "Resume Help", path: "/searchjobs" },
        { label: "Tech Careers in India", path: "/searchjobs?keyword=Developer" },
        { label: "Remote & Hybrid Roles", path: "/searchjobs" },
      ],
    },
  ];

  return (
    <Box sx={{ maxWidth: 1120, mx: "auto", px: { xs: 2, md: 4 }, py: 4 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 3,
        }}
      >
        {columns.map((col) => (
          <Box key={col.title}>
            <Typography sx={{ fontSize: "0.95rem", fontWeight: 800, color: "#0f172a", mb: 1.5 }}>
              {col.title}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {col.items.map((item) => (
                <Typography
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  sx={{
                    fontSize: "0.86rem",
                    color: "#475569",
                    cursor: "pointer",
                    "&:hover": { color: "#0f172a", textDecoration: "underline" },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
