import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import BusinessIcon from '@mui/icons-material/Business';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';

export default function DrawerComponent({
  options = {},
  open,
  setOpenDrawer,
  isLoggedIn,
  onCandidateLogin,
  onLogout,
}) {
  const navigate = useNavigate();
  const menuoptions = Object.keys(options);

  const handleMenuClick = (label) => {
    setOpenDrawer(false);
    if (label === 'Career Compass') {
      navigate('/ai-copilot');
    } else if (label === 'Jobs') {
      navigate('/searchjobs');
    } else {
      navigate(`/searchjobs?keyword=${encodeURIComponent(label)}`);
    }
  };

  const DrawerList = (
    <Box sx={{ width: 260 }} role="presentation">
      <List>
        {menuoptions.map((text) => (
          <ListItem key={text} disablePadding>
            <ListItemButton onClick={() => handleMenuClick(text)}>
              <ListItemIcon>
                <WorkOutlineIcon sx={{ color: '#0f172a' }} />
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => {
              setOpenDrawer(false);
              navigate('/ai-copilot');
            }}
          >
            <ListItemIcon>
              <AutoAwesomeIcon sx={{ color: '#2563eb' }} />
            </ListItemIcon>
            <ListItemText primary="AI Career Copilot" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => {
              setOpenDrawer(false);
              navigate('/companylogin');
            }}
          >
            <ListItemIcon>
              <BusinessIcon sx={{ color: '#0f172a' }} />
            </ListItemIcon>
            <ListItemText primary="Company & Admin Login" />
          </ListItemButton>
        </ListItem>

        {!isLoggedIn ? (
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                setOpenDrawer(false);
                if (onCandidateLogin) onCandidateLogin();
              }}
            >
              <ListItemIcon>
                <PersonOutlineIcon sx={{ color: '#0f172a' }} />
              </ListItemIcon>
              <ListItemText primary="Candidate Login" />
            </ListItemButton>
          </ListItem>
        ) : (
          <>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  setOpenDrawer(false);
                  navigate('/myjobs');
                }}
              >
                <ListItemIcon>
                  <BookmarkBorderIcon sx={{ color: '#0f172a' }} />
                </ListItemIcon>
                <ListItemText primary="My Jobs" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  setOpenDrawer(false);
                  if (onLogout) onLogout();
                }}
              >
                <ListItemIcon>
                  <LogoutIcon sx={{ color: '#0f172a' }} />
                </ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </ListItem>
          </>
        )}
      </List>
    </Box>
  );

  return (
    <Drawer open={open} onClose={() => setOpenDrawer(false)}>
      {DrawerList}
    </Drawer>
  );
}
