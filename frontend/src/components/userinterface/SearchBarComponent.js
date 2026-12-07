import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Autocomplete,
  Box,
  Popper,
  InputAdornment,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import RoomOutlinedIcon from "@mui/icons-material/RoomOutlined";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import { useNavigate } from "react-router-dom";
import { getData } from "../../services/api/FetchNodeServices";

const defaultSkills = [
  { skillid: 1, categoryid: 1, subcategoryid: 1, skills: "Full Stack Developer (MERN)" },
  { skillid: 2, categoryid: 1, subcategoryid: 1, skills: "Frontend Developer (React.js / Next.js)" },
  { skillid: 3, categoryid: 1, subcategoryid: 1, skills: "Backend Developer (Node.js / Express)" },
  { skillid: 4, categoryid: 1, subcategoryid: 2, skills: "Data Analyst & SQL" },
  { skillid: 5, categoryid: 2, subcategoryid: 3, skills: "Digital Marketing & SEO" },
  { skillid: 6, categoryid: 2, subcategoryid: 4, skills: "Sales Executive & Client Relations" },
  { skillid: 7, categoryid: 3, subcategoryid: 5, skills: "Accountant & Tally / GST" },
  { skillid: 8, categoryid: 4, subcategoryid: 6, skills: "HR Executive & Recruitment" },
  { skillid: 9, categoryid: 5, subcategoryid: 7, skills: "UI/UX Designer (Figma)" },
];

const experienceOptions = [
  { expid: "", exp: "Any Experience" },
  { expid: 0, exp: "Fresher (0 yrs)" },
  { expid: 1, exp: "1 year" },
  { expid: 2, exp: "2 years" },
  { expid: 3, exp: "3 years" },
  { expid: 4, exp: "4 years" },
  { expid: 5, exp: "5+ years" },
];

const workLocations = [
  { cityid: 1, cityname: "Bengaluru" },
  { cityid: 2, cityname: "Mumbai" },
  { cityid: 3, cityname: "New Delhi" },
  { cityid: 4, cityname: "Noida" },
  { cityid: 5, cityname: "Gurugram" },
  { cityid: 6, cityname: "Hyderabad" },
  { cityid: 7, cityname: "Pune" },
  { cityid: 8, cityname: "Chennai" },
  { cityid: 9, cityname: "Indore" },
  { cityid: 10, cityname: "Kolkata" },
];

export default function SearchBarComponent({ param_skill, refresh, setRefresh, exp, setExp }) {
  const navigate = useNavigate();

  const [skill, setSkill] = useState(null);
  const [skillInput, setSkillInput] = useState("");
  const [topSkill, setTopSkill] = useState(defaultSkills);
  const [expr, setExpr] = useState("");
  const [location, setLocation] = useState(null);

  useEffect(() => {
    const fetchAllSkill = async () => {
      try {
        const res = await getData("userinterface/fetch_all_skills");
        if (res && Array.isArray(res.data) && res.data.length > 0) {
          setTopSkill(res.data);
        }
      } catch {
        setTopSkill(defaultSkills);
      }
    };
    fetchAllSkill();
  }, []);

  useEffect(() => {
    if (param_skill?.skillid || param_skill?.skills) {
      setSkill(param_skill);
    }
  }, [param_skill?.skillid, param_skill?.skills, param_skill?.categoryid, param_skill?.subcategoryid]);

  const handleSearch = () => {
    const params = {};
    if (skill && typeof skill === "object") {
      if (skill.categoryid) params.categoryid = skill.categoryid;
      if (skill.subcategoryid) params.subcategoryid = skill.subcategoryid;
      if (skill.skillid) params.skillid = skill.skillid;
      if (skill.skills) params.skills = skill.skills;
    } else if (skillInput.trim()) {
      params.keyword = skillInput.trim();
    }

    const activeExp = exp !== undefined && exp !== null ? exp : expr;
    if (activeExp !== "" && activeExp !== null && activeExp !== undefined) {
      params.exp = activeExp;
    }
    if (location?.cityname) {
      params.location = location.cityname;
    }

    const queryString = new URLSearchParams(params).toString();
    navigate(queryString ? `/searchjobs?${queryString}` : "/searchjobs");

    if (setRefresh) {
      setRefresh(!refresh);
    }
  };

  const CustomPopper = (props) => (
    <Popper
      {...props}
      modifiers={[{ name: "offset", options: { offset: [0, 10] } }]}
      sx={{ zIndex: 1300 }}
    />
  );

  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "#ffffff",
          border: "1px solid #cbd5e1",
          padding: "8px 10px 8px 16px",
          borderRadius: "12px",
          width: "100%",
          boxSizing: "border-box",
          gap: "12px",
          boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
        }}
      >
        {/* Stream / Skill */}
        <Autocomplete
          freeSolo
          sx={{ flex: 1.25, minWidth: 160 }}
          options={topSkill}
          value={skill}
          onInputChange={(_e, val) => setSkillInput(val)}
          onChange={(_e, newValue) => setSkill(newValue)}
          isOptionEqualToValue={(option, value) =>
            Boolean(option && value && (option.skillid === value.skillid || option.skills === value.skills))
          }
          PopperComponent={CustomPopper}
          autoHighlight
          getOptionLabel={(option) => {
            if (!option) return "";
            if (typeof option === "string") return option;
            return option.skills || option.categoryname || "";
          }}
          renderOption={(props, option) => (
            <Box component="li" {...props} sx={{ display: "flex", alignItems: "center", gap: 1, fontSize: 13, py: 1 }}>
              <SearchIcon sx={{ color: "#64748b", fontSize: 17 }} />
              {option.skills || option.categoryname}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Role or skill (e.g. React)"
              variant="standard"
              sx={{ "& .MuiInputBase-input": { fontSize: "14px", color: "#0f172a" } }}
              InputProps={{
                ...params.InputProps,
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 17, color: "#64748b" }} />
                  </InputAdornment>
                ),
              }}
            />
          )}
        />

        <Divider orientation="vertical" flexItem />

        {/* Experience */}
        <Autocomplete
          sx={{ flex: 0.9, minWidth: 140 }}
          options={experienceOptions}
          onChange={(_e, newValue) => {
            const val = newValue ? newValue.expid : "";
            if (setExp) setExp(val);
            else setExpr(val);
          }}
          value={
            experienceOptions.find((e) => String(e.expid) === String(exp !== undefined && exp !== null ? exp : expr)) ||
            experienceOptions[0]
          }
          PopperComponent={CustomPopper}
          autoHighlight
          getOptionLabel={(option) => option.exp}
          renderOption={(props, option) => (
            <Box component="li" {...props} sx={{ display: "flex", alignItems: "center", gap: 1, fontSize: 13 }}>
              <WorkOutlineOutlinedIcon sx={{ color: "#64748b", fontSize: 17 }} />
              {option.exp}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Experience"
              variant="standard"
              sx={{ "& .MuiInputBase-input": { fontSize: "14px", color: "#0f172a" } }}
              InputProps={{
                ...params.InputProps,
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <WorkOutlineIcon sx={{ fontSize: 16, color: "#64748b" }} />
                  </InputAdornment>
                ),
              }}
            />
          )}
        />

        <Divider orientation="vertical" flexItem />

        {/* Location */}
        <Autocomplete
          sx={{ flex: 0.95, minWidth: 140 }}
          options={workLocations}
          value={location}
          onChange={(_e, newValue) => setLocation(newValue)}
          PopperComponent={CustomPopper}
          autoHighlight
          getOptionLabel={(option) => option.cityname || ""}
          renderOption={(props, option) => (
            <Box component="li" {...props} sx={{ display: "flex", alignItems: "center", gap: 1, fontSize: 13 }}>
              <RoomOutlinedIcon sx={{ color: "#64748b", fontSize: 17 }} />
              {option.cityname}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="City (e.g. Bengaluru)"
              variant="standard"
              sx={{ "& .MuiInputBase-input": { fontSize: "14px", color: "#0f172a" } }}
              InputProps={{
                ...params.InputProps,
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <PlaceOutlinedIcon sx={{ fontSize: 16, color: "#64748b" }} />
                  </InputAdornment>
                ),
              }}
            />
          )}
        />

        {/* Classic Navy Search Button */}
        <Button
          onClick={handleSearch}
          variant="contained"
          sx={{
            textTransform: "none",
            fontSize: 14,
            px: 3,
            fontWeight: 700,
            bgcolor: "#0f172a",
            color: "#ffffff",
            height: 42,
            borderRadius: "9px",
            whiteSpace: "nowrap",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1e293b", boxShadow: "none" },
          }}
        >
          Search jobs
        </Button>
      </div>
    </div>
  );
}
