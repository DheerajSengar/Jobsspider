import React, { useState } from "react";
import { TextField, Button, Divider, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";

export default function SearchBarMob({ param_skill, refresh, setRefresh }) {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");

  const handleSearch = () => {
    const params = {};
    if (param_skill?.categoryid) params.categoryid = param_skill.categoryid;
    if (param_skill?.subcategoryid) params.subcategoryid = param_skill.subcategoryid;
    if (param_skill?.skillid) params.skillid = param_skill.skillid;
    if (param_skill?.skills) params.skills = param_skill.skills;
    if (keyword.trim()) params.keyword = keyword.trim();

    const queryString = new URLSearchParams(params).toString();
    navigate(queryString ? `/searchjobs?${queryString}` : "/searchjobs");

    if (setRefresh) {
      setRefresh(!refresh);
    }
  };

  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "#ffffff",
          border: "1px solid #cbd5e1",
          padding: "8px 10px",
          borderRadius: "10px",
          gap: "8px",
        }}
      >
        <TextField
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          fullWidth
          placeholder="Search jobs, skills, or city..."
          variant="standard"
          sx={{
            flex: 1,
            "& .MuiInputBase-input": { outline: "none", fontSize: "14px", color: "#0f172a" },
          }}
          InputProps={{
            disableUnderline: true,
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 17, color: "#64748b" }} />
              </InputAdornment>
            ),
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />
        <Divider orientation="vertical" flexItem />
        <Button
          onClick={handleSearch}
          variant="contained"
          sx={{
            textTransform: "none",
            fontSize: 13,
            px: 2,
            fontWeight: 700,
            bgcolor: "#0f172a",
            color: "#ffffff",
            height: 38,
            borderRadius: "8px",
            whiteSpace: "nowrap",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1e293b" },
          }}
        >
          Search
        </Button>
      </div>
    </div>
  );
}
