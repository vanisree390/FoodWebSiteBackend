const express = require('express');
const router = express.Router();
const menu = require('../data/menu.json'); // Save your JSON here

// GET all menu
router.get('/', (req, res) => {
  res.json(menu); // Must send { "menu": [...] }
});

module.exports = router;