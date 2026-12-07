import { Box, Chip, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SearchBarComponent from './SearchBarComponent';
import SearchBarMob from './SearchBarMob';

export default function SearchJobs() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      component="section"
      sx={{
        bgcolor: '#f8fafc',
        borderBottom: '1px solid #e2e8f0',
      }}
    >
      <Box sx={{ maxWidth: 1120, mx: 'auto', px: { xs: 2, md: 4 }, py: { xs: 6, md: 10 } }}>
        <Box sx={{ maxWidth: 820 }}>
          <Chip
            icon={<VerifiedOutlinedIcon sx={{ fontSize: '15px !important', color: '#0f172a !important' }} />}
            label="BENGALURU · MUMBAI · DELHI NCR · HYDERABAD · PUNE"
            size="small"
            sx={{
              bgcolor: '#ffffff',
              border: '1px solid #e2e8f0',
              color: '#0f172a',
              fontWeight: 600,
              letterSpacing: 0.8,
              mb: 3,
            }}
          />

          <Typography
            sx={{
              fontSize: { xs: '2.1rem', sm: '3rem', md: '3.75rem' },
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              color: '#0f172a',
            }}
          >
            Find trusted careers across India.
          </Typography>

          <Typography
            sx={{
              mt: 2.5,
              maxWidth: 580,
              fontSize: { xs: '1rem', md: '1.1rem' },
              lineHeight: 1.7,
              color: '#475569',
            }}
          >
            Explore verified roles from leading Indian companies, connect directly with HR teams, and track applications cleanly.
          </Typography>

          <Box sx={{ mt: 4 }}>{isMobile ? <SearchBarMob /> : <SearchBarComponent />}</Box>

          <Stack
            direction="row"
            spacing={{ xs: 4, sm: 7 }}
            sx={{ mt: 5, pt: 4, borderTop: '1px solid #e2e8f0', flexWrap: 'wrap', rowGap: 2 }}
          >
            {[
              ['50L+', 'Active roles in India'],
              ['10K+', 'Verified employers'],
              ['28+', 'Indian cities'],
            ].map(([value, label]) => (
              <Box key={label}>
                <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', color: '#0f172a', lineHeight: 1.1 }}>
                  {value}
                </Typography>
                <Typography sx={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500, mt: 0.5 }}>
                  {label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
