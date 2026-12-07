var express = require('express');
var router = express.Router();
var {
  CompanyJob,
  Company,
  Category,
  SubCategory,
  RequiredSkill,
  City,
  getNextSequence,
} = require('../db/mongo');
var { verifyAdmin } = require('../middleware/authMiddleware');

router.post('/submit_companyjobs', verifyAdmin, async function (req, res) {
  try {
    const jobid = await getNextSequence('jobid');
    await CompanyJob.create({
      jobid,
      companyid: Number(req.body.companyid),
      categoryid: Number(req.body.categoryid),
      subcategoryid: Number(req.body.subcategoryid),
      skills: req.body.skills,
      educationqualification: req.body.educationqualification,
      benifits: req.body.benifits,
      experience: req.body.experience,
      jobdeatails: req.body.jobdeatails,
      jobtype: req.body.jobtype,
      minsalary: Number(req.body.minsalary) || 0,
      maxsalary: Number(req.body.maxsalary) || 0,
      schedule: req.body.schedule,
      worklocationcity: req.body.worklocationcity,
      supplementalpay: req.body.supplementalpay,
      postdate: req.body.postdate ? new Date(req.body.postdate) : new Date(),
      applicationdeadline: req.body.applicationdeadline ? new Date(req.body.applicationdeadline) : new Date(Date.now() + 30 * 86400000),
      expectedstart: req.body.expectedstart ? new Date(req.body.expectedstart) : new Date(Date.now() + 45 * 86400000),
      applicationquestion: req.body.applicationquestion,
      contactperson: req.body.contactperson,
      emailaddress: req.body.emailaddress,
      mobileno: req.body.mobileno,
    });
    res.status(200).json({ status: true, message: 'Company Job Submitted Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.get('/fetch_all_category', async function (req, res) {
  try {
    const data = await Category.find({}).sort({ categoryid: 1 }).lean();
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/fetch_all_subcategory', async function (req, res) {
  try {
    const data = await SubCategory.find({ categoryid: Number(req.body.categoryid) }).lean();
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/fetch_skills_by_subcategory', async function (req, res) {
  try {
    const data = await RequiredSkill.find({ subcategoryid: Number(req.body.subcategoryid) }).lean();
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.get('/fetch_all_city', async function (req, res) {
  try {
    const data = await City.find({}).sort({ cityid: 1 }).lean();
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.get('/display_all', async function (req, res) {
  try {
    const [jobs, companies, cats, subs] = await Promise.all([
      CompanyJob.find({}).sort({ jobid: -1 }).lean(),
      Company.find({}).lean(),
      Category.find({}).lean(),
      SubCategory.find({}).lean(),
    ]);
    const compMap = new Map(companies.map((c) => [c.companyid, c.companyname]));
    const catMap = new Map(cats.map((c) => [c.categoryid, c.categoryname]));
    const subMap = new Map(subs.map((s) => [s.subcategoryid, s.subcategoryname]));

    const data = jobs.map((j) => ({
      ...j,
      companyname: compMap.get(j.companyid) || '',
      categoryname: catMap.get(j.categoryid) || '',
      subcategoryname: subMap.get(j.subcategoryid) || '',
    }));
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/edit_companyjobs_data', verifyAdmin, async function (req, res) {
  try {
    await CompanyJob.updateOne(
      { jobid: Number(req.body.jobid) },
      {
        $set: {
          companyid: Number(req.body.companyid),
          categoryid: Number(req.body.categoryid),
          subcategoryid: Number(req.body.subcategoryid),
          skills: req.body.skills,
          educationqualification: req.body.educationqualification,
          benifits: req.body.benifits,
          experience: req.body.experience,
          jobdeatails: req.body.jobdeatails,
          jobtype: req.body.jobtype,
          minsalary: Number(req.body.minsalary) || 0,
          maxsalary: Number(req.body.maxsalary) || 0,
          schedule: req.body.schedule,
          worklocationcity: req.body.worklocationcity,
          supplementalpay: req.body.supplementalpay,
          applicationquestion: req.body.applicationquestion,
          contactperson: req.body.contactperson,
          emailaddress: req.body.emailaddress,
          mobileno: req.body.mobileno,
        },
      }
    );
    res.status(200).json({ status: true, message: 'Company Job Updated Successfully' });
  } catch (e) {
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/fetch_job_by_id', async function (req, res) {
  try {
    const job = await CompanyJob.findOne({ jobid: Number(req.body.jobid) }).lean();
    res.status(200).json({ status: true, message: 'Success', data: job ? [job] : [] });
  } catch (e) {
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

module.exports = router;
