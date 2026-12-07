var express = require('express');
var router = express.Router();
var { RequiredSkill, Category, SubCategory, getNextSequence } = require('../db/mongo');
var { verifyAdmin } = require('../middleware/authMiddleware');

router.get('/display_all_category', async function (req, res) {
  try {
    const data = await Category.find({}).sort({ categoryid: 1 }).lean();
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/display_all_subcategory', async function (req, res) {
  try {
    const data = await SubCategory.find({ categoryid: Number(req.body.categoryid) }).lean();
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/submit_skills', verifyAdmin, async function (req, res) {
  try {
    const skillid = await getNextSequence('skillid');
    await RequiredSkill.create({
      skillid,
      categoryid: Number(req.body.categoryid),
      subcategoryid: Number(req.body.subcategoryid),
      skills: req.body.skills,
    });
    res.status(200).json({ status: true, message: 'Skill Submitted Successfully' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.get('/display_all_requiredskills', async function (req, res) {
  try {
    const [skills, cats, subs] = await Promise.all([
      RequiredSkill.find({}).sort({ skillid: 1 }).lean(),
      Category.find({}).lean(),
      SubCategory.find({}).lean(),
    ]);
    const catMap = new Map(cats.map((c) => [c.categoryid, c.categoryname]));
    const subMap = new Map(subs.map((s) => [s.subcategoryid, s.subcategoryname]));
    const data = skills.map((r) => ({
      ...r,
      categoryname: catMap.get(r.categoryid) || '',
      subcategoryname: subMap.get(r.subcategoryid) || '',
    }));
    res.status(200).json({ status: true, message: 'Success', data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/edit_skills', verifyAdmin, async function (req, res) {
  try {
    await RequiredSkill.updateOne(
      { skillid: Number(req.body.skillid) },
      {
        $set: {
          categoryid: Number(req.body.categoryid),
          subcategoryid: Number(req.body.subcategoryid),
          skills: req.body.skills,
        },
      }
    );
    res.status(200).json({ status: true, message: 'Skill Updated Successfully' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

router.post('/delete_skills', verifyAdmin, async function (req, res) {
  try {
    await RequiredSkill.deleteOne({ skillid: Number(req.body.skillid) });
    res.status(200).json({ status: true, message: 'Skill Deleted Successfully' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: false, message: 'Database Error' });
  }
});

module.exports = router;
