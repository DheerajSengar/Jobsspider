import { Box, Typography } from '@mui/material';
import TrendingJobs from './TrendingJobs';

const fallbackJobs = [
  { jobtype: 'Software & IT · Bengaluru', total_jobs: 1200, categoryid: 1, subcategoryid: 1 },
  { jobtype: 'Sales & Marketing · Mumbai', total_jobs: 860, categoryid: 2, subcategoryid: 3 },
  { jobtype: 'Finance & Accounts · Delhi NCR', total_jobs: 540, categoryid: 3, subcategoryid: 5 },
];

export default function TrendingJobsComponent({ items = [] }) {
  const jobs = items.length ? items.slice(0, 6) : fallbackJobs;
  return (
    <Box component="section" sx={{ width: '100%', maxWidth: 1120, mx: 'auto', px: { xs: 2, md: 4 }, py: { xs: 6, md: 8 } }}>
      <Box sx={{ maxWidth: 650, mb: 4 }}>
        <Typography sx={{ color: '#475569', fontSize: '.78rem', fontWeight: 800, letterSpacing: 1.4 }}>
          EXPLORE OPPORTUNITIES
        </Typography>
        <Typography sx={{ color: '#0f172a', mt: 0.7, fontWeight: 800, fontSize: { xs: '1.75rem', md: '2.35rem' }, letterSpacing: '-.03em' }}>
          Roles people are searching for now
        </Typography>
        <Typography sx={{ color: '#64748b', mt: 1, lineHeight: 1.6 }}>
          Start with a popular category or refine your search by skills, experience, and Indian city.
        </Typography>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 2.5 }}>
        {jobs.map((item, index) => (
          <TrendingJobs key={`${item.jobtype}-${index}`} item={item} />
        ))}
      </Box>
    </Box>
  );
}
