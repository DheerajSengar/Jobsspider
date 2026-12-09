import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { Button, Menu, MenuItem, IconButton, Divider, Typography, Avatar, Tooltip } from '@mui/material';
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

  const [popOpen, setPopOpen] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);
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

  const handleCandidateLogin = () => {
    setPopOpen(true);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" elevation={0} sx={{ background: '#ffffff', boxShadow: '0 1px 10px rgba(15, 23, 42, 0.05)', borderBottom: '1px solid #e2e8f0' }}>
        <Toolbar sx={{ minHeight: { xs: 56, sm: 60 }, px: { xs: 2, md: 3 } }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'opacity 0.2s ease',
              '&:hover': { opacity: 0.85 },
            }}
            onClick={() => navigate('/')}
          >
            {matches && (
              <IconButton
                size="small"
                onClick={handleOpenDrawer}
                aria-label="menu"
                sx={{ mr: 0.75, color: '#475569', transition: 'background-color 0.2s ease' }}
              >
                <MenuIcon sx={{ fontSize: 22 }} />
              </IconButton>
            )}
            <img src='/spider.png' style={{ width: 28, height: 28, marginRight: 8, objectFit: 'contain', borderRadius: 6 }} alt="JobsSpider Logo" />
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a', fontFamily: 'Ubuntu', letterSpacing: '-0.4px', fontSize: matches ? '1.05rem' : '1.22rem' }}>
              Jobs<span style={{ color: '#2563eb' }}>Spider</span>
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}>
            {!matches && (
              <Tooltip title="AI Career Copilot">
                <IconButton
                  size="small"
                  aria-label="AI Copilot"
                  onClick={() => navigate('/ai-copilot')}
                  sx={{
                    width: 34,
                    height: 34,
                    bgcolor: '#f1f5f9',
                    color: '#2563eb',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: '#dbeafe',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <AutoAwesomeIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            )}
            {!matches && (
              <Button
                variant="outlined"
                size="small"
                sx={{
                  textTransform: 'none',
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: '#0f172a',
                  px: 1.5,
                  py: 0.55,
                  borderRadius: 1.75,
                  border: '1px solid #cbd5e1',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: '#f8fafc',
                    borderColor: '#0f172a',
                  },
                }}
                onClick={() => navigate('/companylogin')}
              >
                Company & Admin Login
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
                    fontWeight: 600,
                    bgcolor: '#0f172a',
                    color: '#ffffff',
                    borderRadius: 1.75,
                    px: 1.5,
                    py: 0.5,
                    boxShadow: 'none',
                    transition: 'all 0.2s ease',
                    '&:hover': { bgcolor: '#1e293b' },
                  }}
                  onClick={handleCandidateLogin}
                >
                  Login
                </Button>
              ) : (
                <AccountBoxIcon sx={{ fontSize: 28, color: '#0f172a', cursor: 'pointer' }} onClick={handleClickUser} />
              )
            ) : !isLoggedIn ? (
              <Button
                variant="contained"
                size="small"
                sx={{
                  textTransform: 'none',
                  fontSize: 12.5,
                  fontWeight: 600,
                  bgcolor: '#0f172a',
                  color: '#ffffff',
                  borderRadius: 1.75,
                  px: 1.75,
                  py: 0.6,
                  whiteSpace: 'nowrap',
                  boxShadow: 'none',
                  transition: 'all 0.2s ease',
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
                size="small"
                onClick={handleClickUser}
                sx={{
                  p: 0.25,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: '#f1f5f9',
                  },
                }}
              >
                {location.picture ? (
                  <Avatar src={location.picture} sx={{ width: 32, height: 32, border: '1.5px solid #0f172a' }} />
                ) : (
                  <Avatar sx={{ width: 32, height: 32, backgroundColor: '#0f172a', fontWeight: 700, fontSize: 13 }}>
                    {(location.username || location.emailaddress || 'U')[0].toUpperCase()}
                  </Avatar>
                )}
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <DrawerComponent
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

