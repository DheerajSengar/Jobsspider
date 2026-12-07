import { ArrowForward, WorkOutline } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function TrendingJobs({ item = {} }) {
  const navigate = useNavigate();
  const title = item.jobtype || 'Featured opportunities';
  const openJobs = item.total_jobs || 'New';

  const handleExplore = () => {
    const params = new URLSearchParams();
    if (item.categoryid) params.set('categoryid', item.categoryid);
    if (item.subcategoryid) params.set('subcategoryid', item.subcategoryid);
    if (item.jobtype && !item.categoryid) params.set('keyword', item.jobtype);
    navigate(`/searchjobs?${params.toString()}`);
  };

  return (
    <Box
      sx={{
        p: 3,
        minHeight: 210,
        border: '1px solid #e2e8f0',
        borderRadius: 3.5,
        bgcolor: '#ffffff',
        boxShadow: '0 6px 18px rgba(15, 23, 42, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
        '&:hover': {
          transform: 'scale(1.03)',
          borderColor: '#0f172a',
          boxShadow: '0 18px 34px rgba(15, 23, 42, 0.1)',
        },
      }}
    >
      <Box
        sx={{
          width: 46,
          height: 46,
          borderRadius: 2.5,
          display: 'grid',
          placeItems: 'center',
          bgcolor: '#f1f5f9',
          color: '#0f172a',
        }}
      >
        <WorkOutline />
      </Box>
      <Typography sx={{ mt: 2.25, color: '#0f172a', fontSize: '1.2rem', fontWeight: 700 }}>
        {title}
      </Typography>
      <Typography sx={{ mt: 0.75, color: '#64748b', fontSize: '.9rem' }}>
        {openJobs} roles currently listed
      </Typography>
      <Button
        onClick={handleExplore}
        endIcon={<ArrowForward />}
        sx={{
          mt: 'auto',
          pt: 2.5,
          px: 0,
          alignSelf: 'flex-start',
          textTransform: 'none',
          color: '#0f172a',
          fontWeight: 700,
          '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
        }}
      >
        Explore jobs
      </Button>
    </Box>
  );
}
