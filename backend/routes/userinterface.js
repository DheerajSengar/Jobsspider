var express = require('express');
var router = express.Router();
var bcrypt = require('bcryptjs');
const { OAuth2Client } = require('google-auth-library');
const { generateToken, verifyToken } = require('../middleware/authMiddleware');
const {
  Company,
  State,
  City,
  Category,
  SubCategory,
  RequiredSkill,
  CompanyJob,
  User,
  JobApplication,
  SavedJob,
  getNextSequence,
} = require('../db/mongo');

const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID || '',
  process.env.GOOGLE_CLIENT_SECRET || ''
);

async function hydrateJobs(jobs) {
  const [companies, categories, subcategories, states, cities] = await Promise.all([
    Company.find({}).select('-password').lean(),
    Category.find({}).lean(),
    SubCategory.find({}).lean(),
    State.find({}).lean(),
    City.find({}).lean(),
  ]);
  const compMap = new Map(companies.map((c) => [c.companyid, c]));
  const catMap = new Map(categories.map((c) => [c.categoryid, c.categoryname]));
  const subMap = new Map(subcategories.map((s) => [s.subcategoryid, s.subcategoryname]));
  const stateMap = new Map(states.map((s) => [s.stateid, s.statename]));
  const cityMap = new Map(cities.map((c) => [c.cityid, c.cityname]));

  return jobs.map((j) => {
    const comp = compMap.get(j.companyid) || {};
    return {
      ...j,
      companyname: comp.companyname || '',
      companylogo: comp.logo || 'spider.png',
      aboutcompany: comp.aboutcompany || '',
      companyaddress: comp.companyaddress || '',
      categoryname: catMap.get(j.categoryid) || '',
      subcategoryname: subMap.get(j.subcategoryid) || '',
      cityname: cityMap.get(comp.cityid) || j.worklocationcity || '',
      statename: stateMap.get(comp.stateid) || '',
    };
  });
}

// Fetch top companies for homepage
router.get('/user_top_company_display', async function (req, res) {
  try {
    const [companies, states, cities] = await Promise.all([
      Company.find({}).select('-password').sort({ companyid: 1 }).limit(10).lean(),
      State.find({}).lean(),
      City.find({}).lean(),
    ]);
    const stateMap = new Map(states.map((s) => [s.stateid, s.statename]));
    const cityMap = new Map(cities.map((c) => [c.cityid, c.cityname]));
    const data = companies.map((c) => ({
      ...c,
      statename: stateMap.get(c.stateid) || '',
      cityname: cityMap.get(c.cityid) || '',
    }));
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error processing top companies request.' });
  }
});

// Fetch trending jobs for homepage
router.get('/trending_jobs', async function (req, res) {
  try {
    const agg = await CompanyJob.aggregate([
      {
        $group: {
          _id: '$jobtype',
          total_jobs: { $sum: 1 },
          categoryid: { $first: '$categoryid' },
          subcategoryid: { $first: '$subcategoryid' },
        },
      },
      { $sort: { total_jobs: -1 } },
      { $limit: 5 },
      {
        $project: {
          _id: 0,
          jobtype: '$_id',
          total_jobs: 1,
          categoryid: 1,
          subcategoryid: 1,
        },
      },
    ]);
    res.status(200).json({ status: true, message: 'Success', data: agg });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error processing trending jobs.' });
  }
});

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseNumericId(value) {
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? num : null;
}

// Main search jobs
router.post('/main_search_jobs', async function (req, res) {
  try {
    const { categoryid, subcategoryid, expr, time, keyword, location, skills } = req.body;
    const filter = {};

    if (categoryid && parseInt(categoryid, 10) > 0) {
      filter.categoryid = parseInt(categoryid, 10);
    }
    if (subcategoryid && parseInt(subcategoryid, 10) > 0) {
      filter.subcategoryid = parseInt(subcategoryid, 10);
    }
    if (time && parseInt(time, 10) > 0) {
      const cutoff = new Date(Date.now() - parseInt(time, 10) * 86400000);
      filter.postdate = { $gte: cutoff };
    }
    if (location && location.trim() !== '') {
      const loc = location.trim().toLowerCase();
      if (loc === 'bangalore' || loc === 'bengaluru') {
        filter.worklocationcity = { $regex: 'bengaluru|bangalore', $options: 'i' };
      } else if (loc === 'delhi' || loc === 'new delhi') {
        filter.worklocationcity = { $regex: 'delhi', $options: 'i' };
      } else {
        filter.worklocationcity = { $regex: escapeRegex(location.trim()), $options: 'i' };
      }
    }

    let jobs = await CompanyJob.find(filter).sort({ jobid: -1 }).lean();
    let hydrated = await hydrateJobs(jobs);

    if (expr !== undefined && expr !== null && String(expr).trim() !== '') {
      const expVal = parseFloat(expr);
      if (!Number.isNaN(expVal) && expVal < 31) {
        hydrated = hydrated.filter((j) => {
          const parts = String(j.experience || '0-0').split('-').map((n) => parseFloat(n) || 0);
          const minExp = parts[0] ?? 0;
          const maxExp = parts[1] ?? minExp;
          return expVal >= minExp && expVal <= maxExp;
        });
      }
    }

    const searchText = (keyword && keyword.trim()) || (!categoryid && skills && skills.trim()) || '';
    if (searchText) {
      const term = searchText.toLowerCase();
      hydrated = hydrated.filter(
        (j) =>
          (j.jobtype || '').toLowerCase().includes(term) ||
          (j.jobdeatails || '').toLowerCase().includes(term) ||
          (j.categoryname || '').toLowerCase().includes(term) ||
          (j.subcategoryname || '').toLowerCase().includes(term) ||
          (j.skills || '').toLowerCase().includes(term) ||
          (j.companyname || '').toLowerCase().includes(term)
      );
    }

    res.status(200).json({ status: true, message: 'Success', data: hydrated });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error processing job search.' });
  }
});

// Fetch all skills for search autocomplete
router.get('/fetch_all_skills', async function (req, res) {
  try {
    const [skills, categories, subcategories] = await Promise.all([
      RequiredSkill.find({}).lean(),
      Category.find({}).lean(),
      SubCategory.find({}).lean(),
    ]);
    const catMap = new Map(categories.map((c) => [c.categoryid, c.categoryname]));
    const subMap = new Map(subcategories.map((s) => [s.subcategoryid, s.subcategoryname]));
    const data = skills.map((r) => ({
      ...r,
      categoryname: catMap.get(r.categoryid) || '',
      subcategoryname: subMap.get(r.subcategoryid) || '',
    }));
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error processing skills fetch.' });
  }
});

// Check if account exists by email or mobile
router.post('/check_account', async function (req, res) {
  try {
    const emailMobile = req.body.emailMobile;
    if (!emailMobile) {
      return res.status(400).json({ status: false, message: 'Email or mobile number is required.' });
    }
    const user = await User.findOne({
      $or: [{ mobileno: emailMobile }, { emailaddress: emailMobile }],
    })
      .select('-password')
      .lean();
    if (user) {
      res.status(200).json({ status: true, message: 'Account found', data: user });
    } else {
      res.status(200).json({ status: false, message: 'No account found' });
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error checking account.' });
  }
});

// Register new user
router.post('/insert_record', async function (req, res) {
  try {
    const { mobileno, emailaddress, password, username } = req.body;
    if (!mobileno || !emailaddress || !password) {
      return res.status(400).json({ status: false, message: 'Mobile, email, and password are required.' });
    }
    const existing = await User.findOne({ $or: [{ emailaddress }, { mobileno }] });
    if (existing) {
      return res.status(200).json({ status: false, message: 'Account already exists with this email or mobile.' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const userid = await getNextSequence('userid');
    const created = await User.create({
      userid,
      mobileno,
      emailaddress,
      password: hashedPassword,
      username: username || emailaddress.split('@')[0],
    });

    const user = {
      userid: created.userid,
      mobileno: created.mobileno,
      emailaddress: created.emailaddress,
      username: created.username,
    };
    const token = generateToken({ ...user, role: 'user' });
    res.status(200).json({ status: true, message: 'User created successfully', data: user, token });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error during registration.' });
  }
});

// Verify user password
router.post('/check_password', async function (req, res) {
  try {
    const { emailMobile, password } = req.body;
    if (!emailMobile || !password) {
      return res.status(400).json({ status: false, message: 'Credentials are required.' });
    }
    const user = await User.findOne({
      $or: [{ mobileno: emailMobile }, { emailaddress: emailMobile }],
    }).lean();
    if (!user) {
      return res.status(200).json({ status: false, message: 'Invalid credentials' });
    }

    const isMatch =
      typeof user.password === 'string' && user.password.startsWith('$2')
        ? await bcrypt.compare(password, user.password)
        : false;

    if (!isMatch) {
      return res.status(200).json({ status: false, message: 'Invalid Password' });
    }

    delete user.password;
    const token = generateToken({
      userid: user.userid,
      emailaddress: user.emailaddress,
      mobileno: user.mobileno,
      username: user.username,
      role: 'user',
    });
    res.status(200).json({ status: true, message: 'Login Successful', data: user, token });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error during login.' });
  }
});

// Google OAuth login
router.post('/google_login', async function (req, res) {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ status: false, message: 'Missing Google credential.' });
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(500).json({ status: false, message: 'Google sign-in is not configured.' });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      return res.status(400).json({ status: false, message: 'Invalid Google payload.' });
    }

    const email = payload.email;
    const name = payload.name || email.split('@')[0];
    const picture = payload.picture || null;
    const google_id = payload.sub;

    let user = await User.findOne({ emailaddress: email }).lean();
    if (user) {
      await User.updateOne({ userid: user.userid }, { $set: { google_id, picture } });
      delete user.password;
    } else {
      const userid = await getNextSequence('userid');
      const created = await User.create({
        userid,
        mobileno: `G_${Date.now()}`,
        emailaddress: email,
        username: name,
        picture,
        google_id,
      });
      user = created.toObject();
    }

    const token = generateToken({
      userid: user.userid,
      emailaddress: user.emailaddress,
      username: user.username,
      role: 'user',
    });
    res.status(200).json({ status: true, message: 'Google Login Success', data: user, token });
  } catch (e) {
    console.error('Google verification error:', e);
    res.status(401).json({ status: false, message: 'Google token verification failed.' });
  }
});

// Apply for a job
router.post('/apply_job', verifyToken, async function (req, res) {
  try {
    const { user_email, user_phone, resume_url } = req.body;
    const jobid = parseNumericId(req.body.jobid);
    const userid = req.user.userid;
    if (!jobid || !userid) {
      return res.status(400).json({ status: false, message: 'Valid Job ID and User ID are required.' });
    }
    const existing = await JobApplication.findOne({ jobid, userid });
    if (existing) {
      return res.status(200).json({ status: false, message: 'You have already applied for this job.' });
    }
    const applicationid = await getNextSequence('applicationid');
    await JobApplication.create({
      applicationid,
      jobid,
      userid,
      user_email: user_email || req.user.emailaddress || '',
      user_phone: user_phone || req.user.mobileno || '',
      resume_url: resume_url || '',
    });
    res.status(200).json({ status: true, message: 'Application submitted successfully!' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error applying for job.' });
  }
});

// Fetch user's applied jobs
router.get('/user_applications', verifyToken, async function (req, res) {
  try {
    const userid = req.user.userid;
    const apps = await JobApplication.find({ userid }).sort({ applied_at: -1 }).lean();
    if (apps.length === 0) {
      return res.status(200).json({ status: true, data: [] });
    }
    const jobIds = apps.map((a) => a.jobid);
    const jobs = await CompanyJob.find({ jobid: { $in: jobIds } }).lean();
    const hydrated = await hydrateJobs(jobs);
    const jobMap = new Map(hydrated.map((j) => [j.jobid, j]));

    const data = apps.map((a) => {
      const j = jobMap.get(a.jobid) || {};
      return {
        ...a,
        jobtype: j.jobtype || '',
        worklocationcity: j.worklocationcity || '',
        minsalary: j.minsalary || 0,
        maxsalary: j.maxsalary || 0,
        companyname: j.companyname || '',
        companylogo: j.companylogo || '',
      };
    });
    res.status(200).json({ status: true, data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error fetching applications.' });
  }
});

// Save / Bookmark job
router.post('/save_job', verifyToken, async function (req, res) {
  try {
    const jobid = parseNumericId(req.body.jobid);
    const userid = req.user.userid;
    if (!jobid || !userid) {
      return res.status(400).json({ status: false, message: 'Valid Job ID and User ID are required.' });
    }
    const existing = await SavedJob.findOne({ jobid, userid });
    if (existing) {
      await SavedJob.deleteOne({ savedid: existing.savedid });
      return res.status(200).json({ status: true, saved: false, message: 'Removed from saved jobs' });
    }
    const savedid = await getNextSequence('savedid');
    await SavedJob.create({ savedid, jobid, userid });
    res.status(200).json({ status: true, saved: true, message: 'Job saved!' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error toggling saved job.' });
  }
});

// Fetch saved jobs
router.get('/fetch_saved_jobs', verifyToken, async function (req, res) {
  try {
    const userid = req.user.userid;
    const saved = await SavedJob.find({ userid }).sort({ saved_at: -1 }).lean();
    if (saved.length === 0) {
      return res.status(200).json({ status: true, data: [] });
    }
    const jobIds = saved.map((s) => s.jobid);
    const jobs = await CompanyJob.find({ jobid: { $in: jobIds } }).lean();
    const hydrated = await hydrateJobs(jobs);
    const jobMap = new Map(hydrated.map((j) => [j.jobid, j]));
    const ordered = saved.map((s) => jobMap.get(s.jobid)).filter(Boolean);
    res.status(200).json({ status: true, data: ordered });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error fetching saved jobs.' });
  }
});

// Fetch single job details
router.get('/job_details/:jobid', async function (req, res) {
  try {
    const jobid = parseNumericId(req.params.jobid);
    if (!jobid) {
      return res.status(400).json({ status: false, message: 'Invalid job ID' });
    }
    const job = await CompanyJob.findOne({ jobid }).lean();
    if (!job) {
      return res.status(404).json({ status: false, message: 'Job not found' });
    }
    const [hydrated] = await hydrateJobs([job]);
    res.status(200).json({ status: true, data: hydrated });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error fetching job details.' });
  }
});

// Fetch related jobs
router.get('/related_jobs/:jobid', async function (req, res) {
  try {
    const jobid = parseNumericId(req.params.jobid);
    if (!jobid) {
      return res.status(200).json({ status: true, data: [] });
    }
    const currentJob = await CompanyJob.findOne({ jobid }).lean();
    if (!currentJob) {
      return res.status(200).json({ status: true, data: [] });
    }
    const related = await CompanyJob.find({
      jobid: { $ne: currentJob.jobid },
      $or: [{ categoryid: currentJob.categoryid }, { worklocationcity: currentJob.worklocationcity }],
    })
      .limit(4)
      .lean();
    const data = await hydrateJobs(related);
    res.status(200).json({ status: true, data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error fetching related jobs.' });
  }
});

// Withdraw a submitted job application
router.delete('/withdraw_application/:jobid', verifyToken, async function (req, res) {
  try {
    const jobid = parseNumericId(req.params.jobid);
    const userid = req.user.userid;
    if (!jobid || !userid) {
      return res.status(400).json({ status: false, message: 'Valid Job ID and User ID are required.' });
    }
    const deleted = await JobApplication.deleteOne({ jobid, userid });
    if (!deleted || deleted.deletedCount === 0) {
      return res.status(404).json({ status: false, message: 'Application not found.' });
    }
    res.status(200).json({ status: true, message: 'Application withdrawn successfully.' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error withdrawing application.' });
  }
});

// Live platform and job market statistics
router.get('/platform_stats', async function (_req, res) {
  try {
    const [totalJobs, totalCompanies, verifiedCompanies, totalCategories, totalApplications, topCities] = await Promise.all([
      CompanyJob.countDocuments(),
      Company.countDocuments(),
      Company.countDocuments({ verified: 'Verified' }),
      Category.countDocuments(),
      JobApplication.countDocuments(),
      CompanyJob.aggregate([
        { $match: { worklocationcity: { $exists: true, $ne: '' } } },
        { $group: { _id: '$worklocationcity', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
        { $project: { _id: 0, city: '$_id', count: 1 } },
      ]),
    ]);
    res.status(200).json({
      status: true,
      data: {
        totalJobs,
        totalCompanies,
        verifiedCompanies,
        totalCategories,
        totalApplications,
        topCities,
      },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Server error fetching platform statistics.' });
  }
});

module.exports = router;
