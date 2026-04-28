const express = require('express');
const router = express.Router();
const Volunteer = require('../models/Volunteer');

// Get all volunteers
router.get('/', async (req, res) => {
  try {
    const volunteers = await Volunteer.find();
    res.json(volunteers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create new volunteer
router.post('/', async (req, res) => {
  const volunteer = new Volunteer(req.body);
  try {
    const newVol = await volunteer.save();
    res.status(201).json(newVol);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;