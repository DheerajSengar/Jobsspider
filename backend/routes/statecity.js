var express = require('express');
var router = express.Router();
var { State, City } = require('../db/mongo');

router.get('/fetch_all_states', async function (req, res) {
  try {
    const result = await State.find({}).sort({ stateid: 1 }).lean();
    res.status(200).json({ data: result, status: true, message: 'success' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: 'Database error' });
  }
});

router.post('/fetch_all_city', async function (req, res) {
  try {
    const stateid = Number(req.body.stateid);
    const result = await City.find({ stateid }).sort({ cityid: 1 }).lean();
    res.status(200).json({ data: result, status: true, message: 'success' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: 'Database error' });
  }
});

module.exports = router;
