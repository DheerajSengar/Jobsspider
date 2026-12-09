import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Button, Menu, MenuItem, IconButton, Divider, Typography, Avatar } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import DrawerComponent from './DrawerComponent';
import PopupComponent from '../../userinterface/userlogin/PopupComponent';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  var location = useSelector(state => state.user);
  var dispatch = useDispatch();
  var navigate = useNavigate();

  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down('sm'));
  const options = {
    'Jobs': ['Work From Home Jobs', 'Part Time Jobs', 'Freshers Jobs', 'Jobs For Women', 'Full Time Jobs', 'Night Shift Jobs', 'International Jobs', 'Jobs By City', 'Jobs By Department', 'Jobs By Company', 'Jobs By Qualifications', 'Others'],
    'Career Compass': ['AI Resume Builder', 'AI Resume Checker', 'AI Cover Letter Generator', 'AI Interview'],
    'Degree': [],
    'Contest': []
  };

  const [popOpen, setPopOpen] = useState(false);
  const menuoptions = Object.keys(options);

  const [anchorEl, setAnchorEl] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [openDrawer, setOpenDrawer] = useState(false);
  const open = Boolean(anchorEl);
  const [anchorUser, setAnchorUser] = useState(null);
  const openUser = Boolean(anchorUser);

  const handleClickUser = (event) => {
    setAnchorUser(event.currentTarget);
  };
  const handleCloseUser = () => {
    setAnchorUser(null);
  };

  const userLogout = () => {
    dispatch({ type: "DELETE_USER" });
    navigate("/");
  };

  const showUserDetails = () => {
    const displayName = location?.username || location?.emailaddress || location?.mobileno || location?.emailMobile || 'User';
    return (
      <Menu
        id="basic-menu"
        anchorEl={anchorUser}
        open={openUser}
        onClose={handleCloseUser}
        onClick={handleCloseUser}
        slotProps={{
          paper: {
            elevation: 3,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 4px 12px rgba(0,0,0,0.15))',
              mt: 1.5,
              borderRadius: 2,
              minWidth: 200,
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Box style={{ padding: '12px 16px' }}>
          <Typography variant="subtitle2" style={{ fontWeight: 700 }}>
            {displayName}
          </Typography>
          <Typography variant="caption" style={{ color: 'gray' }}>
            {location?.emailaddress || location?.mobileno || ''}
          </Typography>
        </Box>
        <Divider />
        <MenuItem onClick={() => navigate('/ai-copilot')}>
          <AutoAwesomeIcon style={{ marginRight: 8, fontSize: 20, color: '#2563eb' }} /> AI Career Copilot
        </MenuItem>
        <MenuItem onClick={() => navigate('/myjobs')}>
          <BookmarkBorderIcon style={{ marginRight: 8, fontSize: 20, color: '#667eea' }} /> My Jobs
        </MenuItem>
        <MenuItem onClick={() => navigate('/searchjobs')}>
          <WorkOutlineIcon style={{ marginRight: 8, fontSize: 20, color: '#667eea' }} /> Browse Jobs
        </MenuItem>
        <MenuItem onClick={() => navigate('/companylogin')}>
          <AccountBoxIcon style={{ marginRight: 8, fontSize: 20, color: '#667eea' }} /> Employer Portal
        </MenuItem>
        <MenuItem onClick={() => navigate('/loginpage')}>
          <AccountBoxIcon style={{ marginRight: 8, fontSize: 20, color: '#764ba2' }} /> Admin Portal
        </MenuItem>
        <Divider />
        <MenuItem onClick={userLogout} style={{ color: '#d32f2f' }}>
          Logout
        </MenuItem>
      </Menu>
    );
  };

  const isLoggedIn = Boolean(location?.userid);

  const handleOpenDrawer = (event) => {
    event.stopPropagation();
    setOpenDrawer(true);
  };
  const handleClick = (event, item) => {
    setAnchorEl(event.currentTarget);
    setMenuItems(options[item] || []);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const mainMenu = () => {
    return menuoptions.map((item) => {
      return (
        <Button
          key={item}
          onClick={(event) => handleClick(event, item)}
          style={{ textTransform: "capitalize", color: '#212529', fontSize: 14, fontWeight: 700 }}
          endIcon={<KeyboardArrowDownIcon />}
        >
          {item}
        </Button>
      );
    });
  };

  const handleMenuItemClick = (label) => {
    handleClose();
    const lower = label.toLowerCase();
    if (lower.includes('cover letter')) {
      navigate('/ai-copilot?mode=cover_letter');
    } else if (lower.includes('interview')) {
      navigate('/ai-copilot?mode=interview_prep');
    } else if (lower.includes('resume')) {
      navigate('/ai-copilot?mode=match');
    } else if (lower === 'jobs' || lower === 'others') {
      navigate('/searchjobs');
    } else {
      navigate(`/searchjobs?keyword=${encodeURIComponent(label)}`);
    }
  };

  const setMenuFormat = () => {
    const rows = [];
    for (let i = 0; i < menuItems.length; i += 2) {
      rows.push([menuItems[i], menuItems[i + 1] || '']);
    }
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', p: 1.5 }}>
        {rows.map(([left, right], idx) => (
          <Box key={idx} sx={{ width: 420, display: 'flex', flexDirection: 'row', mb: 0.75 }}>
            <Box
              onClick={() => handleMenuItemClick(left)}
              sx={{ width: 200, px: 1.25, py: 0.75, cursor: 'pointer', fontSize: 14, borderRadius: 1, '&:hover': { bgcolor: '#f1f5f9' } }}
            >
              {left}
            </Box>
            {right && (
              <>
                <Box sx={{ borderLeft: '1px solid #e0e0e0', mx: 1.25 }} />
                <Box
                  onClick={() => handleMenuItemClick(right)}
                  sx={{ width: 200, px: 1.25, py: 0.75, cursor: 'pointer', fontSize: 14, borderRadius: 1, '&:hover': { bgcolor: '#f1f5f9' } }}
                >
                  {right}
                </Box>
              </>
            )}
          </Box>
        ))}
      </Box>
    );
  };

  const handleCandidateLogin = () => {
    setPopOpen(true);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" style={{ background: '#ffffff', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', borderBottom: '1px solid #f0f0f0' }}>
        <Toolbar sx={{ height: 70 }}>
          <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => navigate('/')}>
            {matches ? <MenuIcon onClick={handleOpenDrawer} style={{ cursor: 'pointer', color: '#667eea', marginRight: 8, fontSize: 28 }} /> : <></>}
            <img src='/spider.png' style={{ width: 42, height: 42, marginRight: 10 }} alt="JobsSpider Logo" />
            <Typography variant="h5" style={{ fontWeight: 900, color: '#1a202c', fontFamily: 'Ubuntu', letterSpacing: '-0.5px', fontSize: matches ? '1.2rem' : '1.5rem' }}>
              Jobs<span style={{ color: '#667eea' }}>Spider</span>
            </Typography>
          </div>

          {!matches && (
            <div style={{ marginLeft: 40, display: 'flex', alignItems: 'center', flexGrow: 1 }}>
              {mainMenu()}
              <Menu 
                anchorEl={anchorEl} 
                open={open} 
                onClose={handleClose}
                slotProps={{
                  paper: {
                    elevation: 4,
                    sx: {
                      borderRadius: 3,
                      minWidth: 440,
                      maxHeight: 500,
                      overflow: 'auto',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.15)'
                    }
                  }
                }}
              >
                {setMenuFormat()}
              </Menu>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
            {!matches && (
              <Button
                variant="outlined"
                startIcon={<AutoAwesomeIcon sx={{ color: '#2563eb' }} />}
                sx={{
                  textTransform: 'none',
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: '#2563eb',
                  px: 1.75,
                  py: 0.9,
                  borderRadius: 2,
                  border: '1.5px solid #bfdbfe',
                  bgcolor: '#eff6ff',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    bgcolor: '#dbeafe',
                    borderColor: '#2563eb',
                  },
                }}
                onClick={() => navigate('/ai-copilot')}
              >
                AI Copilot
              </Button>
            )}
            {!matches && (
              <Button
                variant="outlined"
                sx={{
                  textTransform: 'none',
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: '#0f172a',
                  px: 2,
                  py: 0.9,
                  borderRadius: 2,
                  border: '1.5px solid #cbd5e1',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    bgcolor: '#f8fafc',
                    borderColor: '#0f172a',
                  },
                }}
                onClick={() => navigate('/companylogin')}
              >
                Employer / Admin Login
              </Button>
            )}

            {matches ? (
              !isLoggedIn ? (
                <Button
                  variant="contained"
                  size="small"
                  sx={{
                    textTransform: 'none',
                    fontSize: 12,
                    fontWeight: 700,
                    bgcolor: '#0f172a',
                    color: '#ffffff',
                    borderRadius: 2,
                    px: 1.75,
                    py: 0.75,
                    boxShadow: 'none',
                    '&:hover': { bgcolor: '#1e293b' },
                  }}
                  onClick={handleCandidateLogin}
                >
                  Login
                </Button>
              ) : (
                <AccountBoxIcon style={{ fontSize: 34, color: '#0f172a', cursor: 'pointer' }} onClick={handleClickUser} />
              )
            ) : !isLoggedIn ? (
              <Button
                variant="contained"
                sx={{
                  textTransform: 'none',
                  fontSize: 13.5,
                  fontWeight: 700,
                  bgcolor: '#0f172a',
                  color: '#ffffff',
                  borderRadius: 2,
                  px: 2.5,
                  py: 1,
                  whiteSpace: 'nowrap',
                  boxShadow: 'none',
                  '&:hover': {
                    bgcolor: '#1e293b',
                    boxShadow: 'none',
                  },
                }}
                onClick={handleCandidateLogin}
              >
                Candidate Login
              </Button>
            ) : (
              <IconButton
                onClick={handleClickUser}
                sx={{
                  p: 0.5,
                  '&:hover': {
                    bgcolor: '#f1f5f9',
                  },
                }}
              >
                {location.picture ? (
                  <Avatar src={location.picture} style={{ width: 38, height: 38, border: '2px solid #0f172a' }} />
                ) : (
                  <Avatar style={{ width: 38, height: 38, backgroundColor: '#0f172a', fontWeight: 700, fontSize: 15 }}>
                    {(location.username || location.emailaddress || 'U')[0].toUpperCase()}
                  </Avatar>
                )}
              </IconButton>
            )}
          </div>
        </Toolbar>
      </AppBar>

      <DrawerComponent
        options={options}
        open={openDrawer}
        setOpenDrawer={setOpenDrawer}
        isLoggedIn={isLoggedIn}
        onCandidateLogin={handleCandidateLogin}
        onLogout={userLogout}
      />
      <PopupComponent open={popOpen} setClose={setPopOpen} />
      {showUserDetails()}
    </Box>
  );
}

