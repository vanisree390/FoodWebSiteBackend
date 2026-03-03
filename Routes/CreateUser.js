const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
const jwt=require("jsonwebtoken")
const bcrypt = require('bcryptjs')
const jwtSecret="iamvanisree"


// ================= CREATE USER =================

router.post(
  "/createuser",
  [
    body('email').isEmail(),
    body('name').isLength({ min: 3 }),
    body('password', 'Password must be at least 5 characters').isLength({ min: 5 })
  ],
  async (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {

      // 🔍 Check if user already exists
      let existingUser = await User.findOne({ email: req.body.email });
      if (existingUser) {
        return res.status(400).json({ success: false, errors: "User already exists" });
      }

      // 🔐 Hash password
      const salt = await bcrypt.genSalt(10);
      const secPassword = await bcrypt.hash(req.body.password, salt);

      // 💾 Save user with encrypted password
      await User.create({
        name: req.body.name,
        email: req.body.email,
        password: secPassword,   // ✅ encrypted password saved
        location: req.body.location
      });

      return res.json({ success: true });

    } catch (error) {
      console.log(error);
      return res.status(500).json({ success: false });
    }
  }
);


// ================= LOGIN USER =================

router.post(
  "/loginuser",
  [
    body('email').isEmail(),
    body('password', 'Password must be at least 5 characters').isLength({ min: 5 })
  ],
  async (req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {

      // 🔍 Find user
      let userData = await User.findOne({ email: req.body.email });

      if (!userData) {
        return res.status(400).json({ success: false, errors: "Invalid credentials" });
      }

      // 🔐 Compare hashed password
      const isMatch = await bcrypt.compare(req.body.password, userData.password);

      if (!isMatch) {
        return res.status(400).json({ success: false, errors: "Invalid credentials" });
      }
      const data={
        user:{
            id:userData.id
        }
      }  
      const authToken=jwt.sign(data,jwtSecret)
      return res.json({ success: true,authToken:authToken });

    } catch (error) {
      console.log(error);
      return res.status(500).json({ success: false });
    }
  }
);

module.exports = router;