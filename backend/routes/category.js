var express = require('express');
var router = express.Router();
var upload = require('./multer');
var { Category, getNextSequence } = require('../db/mongo');
var { verifyAdmin } = require('../middleware/authMiddleware');

router.post('/submit_category', verifyAdmin, upload.single('icon'), async function (req, res) {
  try {
    const categoryid = await getNextSequence('categoryid');
    await Category.create({
      categoryid,
      categoryname: req.body.categoryname,
      categorypicture: req.file ? req.file.filename : 'category.png',
    });
    res.status(200).json({ status: true, message: 'Category Submitted Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.post('/edit_category_data', verifyAdmin, async function (req, res) {
  try {
    await Category.updateOne(
      { categoryid: Number(req.body.categoryid) },
      { $set: { categoryname: req.body.categoryname } }
    );
    res.status(200).json({ status: true, message: 'Category Name Updated Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.post('/edit_category_picture', verifyAdmin, upload.single('icon'), async function (req, res) {
  try {
    await Category.updateOne(
      { categoryid: Number(req.body.categoryid) },
      { $set: { categorypicture: req.file ? req.file.filename : 'category.png' } }
    );
    res.status(200).json({ status: true, message: 'Category Picture Updated Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.post('/delete_category', verifyAdmin, async function (req, res) {
  try {
    await Category.deleteOne({ categoryid: Number(req.body.categoryid) });
    res.status(200).json({ status: true, message: 'Category Deleted Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.get('/display_all', async function (req, res) {
  try {
    const data = await Category.find({}).sort({ categoryid: 1 }).lean();
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

module.exports = router;
