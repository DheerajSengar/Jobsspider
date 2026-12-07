import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const DEPARTMENTS = [
  { label: "Information Technology (IT)", categoryid: 1 },
  { label: "Sales & Marketing", categoryid: 2 },
  { label: "Finance & Accounting", categoryid: 3 },
  { label: "Human Resources (HR)", categoryid: 4 },
  { label: "Design & Creative", categoryid: 5 },
  { label: "Data Science & Analytics", keyword: "Data" },
];

export default function JobsByDepartment() {
  const navigate = useNavigate();

  return (
    <Box sx={{ maxWidth: 1120, mx: "auto", px: { xs: 2, md: 4 }, py: 4 }}>
      <Typography sx={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", mb: 2 }}>
        Jobs by Department
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)" },
          gap: 1.25,
        }}
      >
        {DEPARTMENTS.map((dept) => (
          <Typography
            key={dept.label}
            onClick={() =>
              navigate(
                dept.categoryid
                  ? `/searchjobs?categoryid=${dept.categoryid}`
                  : `/searchjobs?keyword=${encodeURIComponent(dept.keyword)}`
              )
            }
            sx={{
              fontSize: "0.88rem",
              color: "#475569",
              cursor: "pointer",
              "&:hover": { color: "#0f172a", textDecoration: "underline" },
            }}
          >
            {dept.label}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}
