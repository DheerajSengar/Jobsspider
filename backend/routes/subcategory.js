var express = require('express');
var router = express.Router();
var upload = require('./multer');
var { SubCategory, Category, getNextSequence } = require('../db/mongo');
var { verifyAdmin } = require('../middleware/authMiddleware');

router.post('/submit_subcategory', verifyAdmin, upload.single('icon'), async function (req, res) {
  try {
    const subcategoryid = req.body.subcategoryid
      ? Number(req.body.subcategoryid)
      : await getNextSequence('subcategoryid');
    await SubCategory.create({
      subcategoryid,
      categoryid: Number(req.body.categoryid),
      subcategoryname: req.body.subcategoryname,
      subcategorypicture: req.file ? req.file.filename : 'subcategory.png',
    });
    res.status(200).json({ status: true, message: 'SubCategory Submitted Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/edit_subcategory_data', verifyAdmin, async function (req, res) {
  try {
    await SubCategory.updateOne(
      { subcategoryid: Number(req.body.subcategoryid) },
      { $set: { subcategoryname: req.body.subcategoryname } }
    );
    res.status(200).json({ status: true, message: 'SubCategory Name Updated Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.post('/edit_subcategory_picture', verifyAdmin, upload.single('icon'), async function (req, res) {
  try {
    await SubCategory.updateOne(
      { subcategoryid: Number(req.body.subcategoryid) },
      { $set: { subcategorypicture: req.file ? req.file.filename : 'subcategory.png' } }
    );
    res.status(200).json({ status: true, message: 'SubCategory Picture Updated Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.post('/delete_subcategory', verifyAdmin, async function (req, res) {
  try {
    await SubCategory.deleteOne({ subcategoryid: Number(req.body.subcategoryid) });
    res.status(200).json({ status: true, message: 'SubCategory Deleted Successfully' });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

router.get('/display_all', async function (req, res) {
  try {
    const [subs, cats] = await Promise.all([
      SubCategory.find({}).sort({ subcategoryid: 1 }).lean(),
      Category.find({}).lean(),
    ]);
    const catMap = new Map(cats.map((c) => [c.categoryid, c.categoryname]));
    const data = subs.map((s) => ({
      ...s,
      categoryname: catMap.get(s.categoryid) || '',
    }));
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    console.error('Error:', e);
    res.status(200).json({ status: false, message: 'Database Error' });
  }
});

module.exports = router;
