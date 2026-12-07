import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useLocation } from "react-router-dom";
import FirstFilterComponent from "../../userinterface/filterpage/FilterFirstComponent";
import FilterMiddleComponent from "../../userinterface/filterpage/FilterMiddleComponent";
import FilterLastComponent from "../../userinterface/filterpage/FilterLastComponent";
import SearchBarComponent from "../../components/userinterface/SearchBarComponent";
import SearchBarMob from "../../components/userinterface/SearchBarMob";
import Header from "../../components/userinterface/Header";
import UserReviewComponent from "../../components/userinterface/UserReviewComponent";
import Footer from "../../components/userinterface/Footer";
import { postData } from "../../services/api/FetchNodeServices";

export default function ShowFilterJobsComponent() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down("sm"));
  const location = useLocation();

  const keys = new URLSearchParams(location.search);
  const skill = keys.get("skills");
  const skill_id = keys.get("skillid");
  const categoryid = keys.get("categoryid");
  const subcategoryid = keys.get("subcategoryid");
  const expr = keys.get("exp");
  const keyword = keys.get("keyword");
  const locationName = keys.get("location");

  const [jobs, setJobsList] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [exp, setExp] = useState(expr || "");
  const [time, setTime] = useState("-1");

  useEffect(() => {
    const getJobs = async () => {
      try {
        const res = await postData("userinterface/main_search_jobs", {
          skills: skill,
          skillid: skill_id,
          categoryid,
          subcategoryid,
          expr: exp,
          time,
          keyword,
          location: locationName,
        });
        setJobsList(res.data || []);
      } catch (error) {
        console.error("Error fetching jobs:", error);
        setJobsList([]);
      }
    };
    getJobs();
  }, [refresh, exp, time, skill, skill_id, categoryid, subcategoryid, keyword, locationName]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Header />

      <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto", px: { xs: 2, md: 4 }, pt: 4, pb: 6 }}>
        <Box sx={{ mb: 4 }}>
          {matches ? (
            <SearchBarMob
              param_skill={{ skills: skill, skillid: skill_id, categoryid, subcategoryid }}
              refresh={refresh}
              setRefresh={setRefresh}
            />
          ) : (
            <SearchBarComponent
              param_skill={{ skills: skill, skillid: skill_id, categoryid, subcategoryid }}
              refresh={refresh}
              setRefresh={setRefresh}
              exp={exp}
              setExp={setExp}
            />
          )}
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "260px minmax(0, 1fr) 260px" },
            gap: 3,
            alignItems: "start",
          }}
        >
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <FirstFilterComponent exp={exp} setExp={setExp} time={time} setTime={setTime} />
          </Box>

          <Box>
            <FilterMiddleComponent jobData={jobs} />
          </Box>

          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <FilterLastComponent />
          </Box>
        </Box>
      </Box>

      <UserReviewComponent />
      <Footer />
    </Box>
  );
}
