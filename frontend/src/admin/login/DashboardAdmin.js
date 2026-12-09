import React, { useEffect } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import category from "../../assets/category.png";
import subcategory from "../../assets/subcategory.png";
import skill from "../../assets/skill.png";
import verification from "../../assets/verification.png";
import shutdown from "../../assets/shutdown.png";
import companies from "../../assets/company.png";
import dashboard from "../../assets/dashboard.png";
import Category from "../category/Category";
import SubCategory from "../subcategory/SubCategory";
import DisplayAllSubCategory from "../subcategory/DisplayAllSubCategory";
import RequiredSkills from "../requiredskill/RequiredSkills";
import DisplayAllCategory from "../category/DisplayAllCategory";
import DisplayAllRequiredSkills from '../requiredskill/DisplayAllRequiredSkills';
import DisplayAllCompanyJobs from '../companyjobs/DisplayAllCompanyJobs';
import Company from "../companies/Company";
import DisplayAllCompany from "../companies/DisplayAllCompany";
import CompanyVerification from "../companies/CompanyVerification";
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Button from '@mui/material/Button';
import Swal from 'sweetalert2';

export default function DashboardAdmin() {
  const navigate = useNavigate();
  const location = useLocation();
  let adminData = null;
  try {
    const raw = localStorage.getItem("ADMIN");
    adminData = raw ? JSON.parse(raw) : null;
  } catch (e) {
    adminData = null;
  }

  useEffect(() => {
    if (!adminData) {
      Swal.fire('Session Expired', 'Please login with Admin credentials.', 'warning');
      navigate("/loginpage");
    }
  }, [adminData, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("ADMIN");
    localStorage.removeItem("adminToken");
    Swal.fire({
      icon: 'info',
      title: 'Logged Out',
      text: 'You have been logged out of the Admin Dashboard.',
      timer: 1500,
      showConfirmButton: false
    });
    navigate("/loginpage");
  };

  const navItems = [
    { label: 'All Company Jobs', path: '/dashboardadmin/displayallcompanyjobs', icon: dashboard, alt: 'Dashboard' },
    { label: 'All Categories', path: '/dashboardadmin/displayallcategory', icon: category, alt: 'Categories' },
    { label: 'Sub-Categories', path: '/dashboardadmin/displayallsubcategory', icon: subcategory, alt: 'Subcategories' },
    { label: 'All Job Skills', path: '/dashboardadmin/displayallrequiredskills', icon: skill, alt: 'Job Skills' },
    { label: 'Company Verification', path: '/dashboardadmin/companyverification', icon: verification, alt: 'Verification' },
    { label: 'List Companies', path: '/dashboardadmin/displayallcompany', icon: companies, alt: 'Companies' },
  ];

  const isActivePath = (path) => {
    if (path === '/dashboardadmin/displayallcompanyjobs' && (location.pathname === '/dashboardadmin' || location.pathname === '/dashboardadmin/')) {
      return true;
    }
    return location.pathname === path;
  };

  const menuList = () => {
    return (
      <Box
        sx={{
          p: 1.5,
          width: '100%',
          boxSizing: 'border-box',
          border: '1px solid #e2e8f0',
          borderRadius: 3,
          backgroundColor: '#ffffff',
          position: { md: 'sticky' },
          top: { md: 24 },
        }}
      >
        <nav aria-label="admin navigation">
          <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            {navItems.map((item) => {
              const active = isActivePath(item.path);
              return (
                <ListItem key={item.path} disablePadding>
                  <ListItemButton
                    selected={active}
                    onClick={() => navigate(item.path)}
                    sx={{
                      borderRadius: 2,
                      py: 1,
                      '&.Mui-selected': {
                        bgcolor: '#eff6ff',
                        color: '#1d4ed8',
                        '& .MuiListItemText-primary': { fontWeight: 700 },
                      },
                      '&.Mui-selected:hover': {
                        bgcolor: '#dbeafe',
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 38 }}>
                      <img src={item.icon} style={{ width: 22, height: 22, objectFit: 'contain' }} alt={item.alt} />
                    </ListItemIcon>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ fontSize: '0.92rem', fontWeight: active ? 700 : 500 }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </nav>

        <Divider sx={{ my: 1.5 }} />

        <nav aria-label="secondary navigation">
          <List disablePadding>
            <ListItem disablePadding>
              <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, py: 1 }}>
                <ListItemIcon sx={{ minWidth: 38 }}>
                  <img src={shutdown} style={{ width: 22, height: 22, objectFit: 'contain' }} alt="Logout" />
                </ListItemIcon>
                <ListItemText
                  primary="Logout"
                  primaryTypographyProps={{ fontSize: '0.92rem', fontWeight: 600, color: '#dc2626' }}
                />
              </ListItemButton>
            </ListItem>
          </List>
        </nav>
      </Box>
    );
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <AppBar position="static" elevation={0} sx={{ backgroundColor: '#0f172a', borderBottom: '1px solid #1e293b' }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', maxWidth: 1440, width: '100%', mx: 'auto', px: { xs: 2, md: 3 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => navigate('/dashboardadmin')}>
            <img src='/spider.png' style={{ width: 34, height: 34, marginRight: 10 }} alt="JobsSpider Admin" />
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#ffffff', fontFamily: 'Ubuntu', display: 'flex', alignItems: 'center', gap: 1 }}>
              JobsSpider <span style={{ color: '#38bdf8', fontSize: 13, fontWeight: 700 }}>Admin Control</span>
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Button
              size="small"
              variant="outlined"
              onClick={() => navigate('/')}
              sx={{
                color: '#e2e8f0',
                borderColor: '#334155',
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
                '&:hover': { borderColor: '#94a3b8', bgcolor: 'rgba(255,255,255,0.06)' },
              }}
            >
              View Site
            </Button>
            {adminData && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ color: '#e2e8f0', fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>
                  {adminData.adminname || adminData.emailid}
                </Typography>
                <Avatar sx={{ backgroundColor: '#0284c7', width: 34, height: 34, fontSize: 15, fontWeight: 700 }}>
                  {(adminData.adminname || 'A')[0].toUpperCase()}
                </Avatar>
              </Box>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          flex: 1,
          width: '100%',
          maxWidth: 1440,
          mx: 'auto',
          px: { xs: 2, md: 3 },
          py: 3,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '260px minmax(0, 1fr)' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        <Box>{menuList()}</Box>
        <Box
          sx={{
            minWidth: 0,
            overflowX: 'auto',
            backgroundColor: '#ffffff',
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
          }}
        >
          <Routes>
            <Route element={<DisplayAllCompanyJobs />} path={'/displayallcompanyjobs'} />
            <Route element={<DisplayAllCategory />} path={'/displayallcategory'} />
            <Route element={<Category />} path={'/category'} />
            <Route element={<Company />} path={'/company'} />
            <Route element={<DisplayAllSubCategory />} path={'/displayallsubcategory'} />
            <Route element={<SubCategory />} path={'/subcategory'} />
            <Route element={<RequiredSkills />} path={'/requiredskills'} />
            <Route element={<DisplayAllRequiredSkills />} path={'/displayallrequiredskills'} />
            <Route element={<DisplayAllCompany />} path={'/displayallcompany'} />
            <Route element={<CompanyVerification />} path={'/companyverification'} />
            <Route element={<DisplayAllCompanyJobs />} path={'/'} />
          </Routes>
        </Box>
      </Box>
    </Box>
  );
}



