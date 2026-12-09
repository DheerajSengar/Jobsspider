import React, { useEffect, useState } from "react";
import { Box, Divider, Fab, Tooltip } from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { useNavigate } from "react-router-dom";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import Header from "../components/userinterface/Header";
import ScrollComponent from "../components/userinterface/ScrollComponent";
import TrendingJobsComponent from "../components/userinterface/TrendingJobsComponent";
import TwoPeopleHireComponent from "../components/userinterface/TwoPeopleHireComponent";
import DownloadJobsSpider from "../components/userinterface/DownloadJobsSpider";
import GetResumeHelp from "../components/userinterface/GetResumeHelp";
import Footer from "../components/userinterface/Footer";
import JobCity from "../components/userinterface/JobCity";
import HireCity from "../components/userinterface/HireCity";
import Popularjobs from "../components/userinterface/PopularJobs";
import JobsByDepartment from "../components/userinterface/JobsByDepartment";
import Links from "../components/userinterface/Links";
import UserReviewComponent from "../components/userinterface/UserReviewComponent";
import ScrollReveal from "../components/userinterface/ScrollReveal";
import { getData } from "../services/api/FetchNodeServices";
import SearchJobs from "../components/userinterface/SearchJobs";

export default function Home() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const navigate = useNavigate();

  const [topCompanies, setTopCompanies] = useState([]);
  const [trendingJobs, setTrendingJobs] = useState([]);

  const fetchAllTopCompanies = async () => {
    try {
      const res = await getData("userinterface/user_top_company_display");
      if (res && res.data) {
        setTopCompanies(res.data);
      }
    } catch (error) {
      console.error("Error fetching top companies:", error);
      setTopCompanies([]);
    }
  };

  const fetchTrendingJobs = async () => {
    try {
      const res = await getData("userinterface/trending_jobs");
      if (res && res.data) {
        setTrendingJobs(res.data);
      }
    } catch (error) {
      console.error("Error fetching trending jobs:", error);
      setTrendingJobs([]);
    }
  };

  useEffect(() => {
    fetchAllTopCompanies();
    fetchTrendingJobs();
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", bgcolor: "#ffffff" }}>
      <Header />

      <SearchJobs />

      <ScrollReveal>
        <Box sx={{ width: "100%" }}>
          <TrendingJobsComponent items={trendingJobs} />
        </Box>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Box sx={{ width: "100%", maxWidth: 1120, mx: "auto", px: { xs: 2, md: 4 }, pb: 6 }}>
          <ScrollComponent data={topCompanies} />
        </Box>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <UserReviewComponent />
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Box sx={{ width: "100%", px: { xs: 2, md: 4 }, py: { xs: 5, md: 7 } }}>
          <TwoPeopleHireComponent />
        </Box>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Box sx={{ width: "100%", px: { xs: 2, md: 4 }, pb: { xs: 5, md: 7 } }}>
          <DownloadJobsSpider />
        </Box>
      </ScrollReveal>

      {matches && (
        <ScrollReveal delay={80}>
          <Box sx={{ width: "100%", px: { xs: 2, md: 4 }, pb: { xs: 6, md: 8 } }}>
            <GetResumeHelp />
          </Box>
        </ScrollReveal>
      )}

      <ScrollReveal delay={80}>
        <Box sx={{ width: "100%" }}>
          <JobCity />
          <Divider />
          <HireCity />
          <Divider />
          <Popularjobs />
          <Divider />
          <JobsByDepartment />
          <Divider />
          <Links />
        </Box>
      </ScrollReveal>

      <Footer />

      <Tooltip title="Open AI Career Copilot" placement="left">
        <Fab
          variant="extended"
          aria-label="AI Copilot"
          onClick={() => navigate("/ai-copilot")}
          sx={{
            position: "fixed",
            bottom: { xs: 20, md: 28 },
            right: { xs: 20, md: 28 },
            zIndex: 1200,
            bgcolor: "#0f172a",
            color: "#ffffff",
            fontWeight: 700,
            textTransform: "none",
            px: 2.25,
            boxShadow: "0 12px 28px rgba(15, 23, 42, 0.28)",
            "&:hover": { bgcolor: "#1e293b" },
          }}
        >
          <AutoAwesomeIcon sx={{ mr: 1, color: "#60a5fa", fontSize: 20 }} />
          AI Copilot
        </Fab>
      </Tooltip>
    </Box>
  );
}
