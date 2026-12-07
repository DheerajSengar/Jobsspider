var express = require('express');
var router = express.Router();
var bcrypt = require('bcryptjs');
var { Admin } = require('../db/mongo');
var { generateToken } = require('../middleware/authMiddleware');

router.post('/check_password', async function (req, res) {
  try {
    const { emailid, password } = req.body;
    if (!emailid || !password) {
      return res.status(400).json({ status: false, message: 'Email/Mobile and password are required' });
    }

    const admin = await Admin.findOne({
      $or: [{ emailid }, { mobileno: emailid }],
    }).lean();

    if (!admin) {
      return res.status(200).json({ status: false, data: [], message: 'Invalid Email ID / Mobile / Password' });
    }

    const isMatch =
      typeof admin.password === 'string' && admin.password.startsWith('$2')
        ? await bcrypt.compare(password, admin.password)
        : false;

    if (!isMatch) {
      return res.status(200).json({ status: false, data: [], message: 'Invalid Email ID / Mobile / Password' });
    }

    const token = generateToken({ adminid: admin.adminid, emailid: admin.emailid, role: 'admin' });
    delete admin.password;
    return res.status(200).json({
      status: true,
      data: admin,
      token,
      message: 'Success',
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ status: false, message: 'Database Error' });
  }
});

module.exports = router;
