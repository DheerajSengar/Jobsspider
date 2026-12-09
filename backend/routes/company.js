var express = require('express');
var router = express.Router();
var upload = require('./multer');
var bcrypt = require('bcryptjs');
var { Company, State, City, getNextSequence } = require('../db/mongo');
var { generateToken, verifyAdmin } = require('../middleware/authMiddleware');

router.post('/check_password', async function (req, res) {
  try {
    const identifier = String(req.body.emailid || '').trim();
    const password = req.body.password;
    if (!identifier || !password) {
      return res.status(400).json({ status: false, message: 'Email/Mobile and password are required' });
    }

    const company = await Company.findOne({
      $or: [{ emailid: identifier }, { mobileno: identifier }],
    }).lean();

    if (!company) {
      return res.status(200).json({ status: false, data: [], message: 'Invalid Email ID / Mobile / Password' });
    }

    const isMatch =
      typeof company.password === 'string' && company.password.startsWith('$2')
        ? await bcrypt.compare(password, company.password)
        : false;

    if (!isMatch) {
      return res.status(200).json({ status: false, data: [], message: 'Invalid Email ID / Mobile / Password' });
    }

    const token = generateToken({ companyid: company.companyid, emailid: company.emailid, role: 'company' });
    delete company.password;
    return res.status(200).json({ status: true, data: company, token, message: 'Success' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/submit_company', verifyAdmin, upload.single('icon'), async function (req, res) {
  try {
    const companyid = await getNextSequence('companyid');
    const hashedPassword = req.body.password ? await bcrypt.hash(req.body.password, 12) : null;
    await Company.create({
      companyid,
      companyname: req.body.companyname,
      companyowner: req.body.companyowner,
      companyaddress: req.body.companyaddress,
      stateid: req.body.stateid ? Number(req.body.stateid) : null,
      cityid: req.body.cityid ? Number(req.body.cityid) : null,
      emailid: req.body.emailid,
      mobileno: req.body.mobileno,
      contactperson: req.body.contactperson,
      aboutcompany: req.body.aboutcompany,
      registrationno: req.body.registrationno,
      pancard: req.body.pancard,
      password: hashedPassword,
      verified: req.body.verified || 'Unverified',
      logo: req.file ? req.file.filename : 'spider.png',
    });
    res.status(200).json({ status: true, message: 'Company Submitted Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.post('/update_company_verify', verifyAdmin, async function (req, res) {
  try {
    await Company.updateOne(
      { companyid: Number(req.body.companyid) },
      { $set: { verified: req.body.verified } }
    );
    res.status(200).json({ status: true, message: 'Company Verification Updated Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.get('/display_all', async function (req, res) {
  try {
    const [companies, states, cities] = await Promise.all([
      Company.find({}).select('-password').sort({ companyid: 1 }).lean(),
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
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.post('/edit_company_data', verifyAdmin, upload.single('icon'), async function (req, res) {
  try {
    await Company.updateOne(
      { companyid: Number(req.body.companyid) },
      {
        $set: {
          companyname: req.body.companyname,
          companyowner: req.body.companyowner,
          companyaddress: req.body.companyaddress,
          stateid: req.body.stateid ? Number(req.body.stateid) : null,
          cityid: req.body.cityid ? Number(req.body.cityid) : null,
          emailid: req.body.emailid,
          mobileno: req.body.mobileno,
          contactperson: req.body.contactperson,
          aboutcompany: req.body.aboutcompany,
          registrationno: req.body.registrationno,
          pancard: req.body.pancard,
          verified: req.body.verified,
        },
      }
    );
    res.status(200).json({ status: true, message: 'Company Updated Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.post('/edit_company_picture', verifyAdmin, upload.single('icon'), async function (req, res) {
  try {
    await Company.updateOne(
      { companyid: Number(req.body.companyid) },
      { $set: { logo: req.file ? req.file.filename : 'spider.png' } }
    );
    res.status(200).json({ status: true, message: 'Company Logo Updated Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.post('/delete_company', verifyAdmin, upload.single('icon'), async function (req, res) {
  try {
    await Company.deleteOne({ companyid: Number(req.body.companyid) });
    res.status(200).json({ status: true, message: 'Company Deleted Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

module.exports = router;
