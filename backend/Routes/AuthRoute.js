const express = require("express");
const {
  currentUser,
  login,
  logout,
  signup,
} = require("../Controllers/AuthController");

const router = express.Router();

// ================= AUTH =================

// Get current logged-in user
router.post("/", currentUser);
router.get("/", currentUser);
router.get("/me", currentUser);

// Login user
router.post("/login", login);

// Logout user
router.post("/logout", logout);

// Create account and sign the new user in.
router.post("/signup", signup);

module.exports = router;