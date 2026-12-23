const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../Models/UsersModel");
const { createSecretToken } = require("../Utils/SecretToken");
const response = require("../Utils/ResponseHandler");

// ================= HELPERS =================
const normalizeEmail = (email = "") => email.trim().toLowerCase();

const safeUserResponse = (user) => ({
  id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  age: user.age,
  gender: user.gender,
  email: user.email,
  username: user.username,
  createdAt: user.createdAt,
});

const setAuthCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 3 * 24 * 60 * 60 * 1000,
  });
};

// ================= CONTROLLERS =================

// SIGNUP
const signup = async (req, res) => {
  try {
    const { firstName, lastName, age, gender, email, password } =
      req.body || {};

    const normalizedEmail = normalizeEmail(email);

    if (
      !firstName ||
      !lastName ||
      !age ||
      !gender ||
      !normalizedEmail ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    const numericAge = Number(age);
    if (Number.isNaN(numericAge) || numericAge < 13 || numericAge > 120) {
      return res.status(400).json({
        success: false,
        message: "Invalid age",
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      age: numericAge,
      gender: gender.trim(),
      email: normalizedEmail,
      username: normalizedEmail,
      password, // hashed by Mongoose pre-save hook
    });

    const token = createSecretToken(user._id);
    setAuthCookie(res, token);

    return res.json({
      success: true,
      message: "Signup successful",
      user: safeUserResponse(user),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Signup failed",
    });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = createSecretToken(user._id);
    setAuthCookie(res, token);

    return res.json({
      success: true,
      message: "Login successful",
      user: safeUserResponse(user),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Login failed",
    });
  }
};

// CURRENT USER
const currentUser = async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.json({ status: false, user: null });
    }

    if (!process.env.TOKEN_KEY) {
      throw new Error("TOKEN_KEY missing");
    }

    const decoded = jwt.verify(token, process.env.TOKEN_KEY);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.json({ status: false, user: null });
    }

    return res.json({
      status: true,
      user: safeUserResponse(user),
    });
  } catch {
    return res.json({ status: false, user: null });
  }
};

// LOGOUT
const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return res.json({
    success: true,
    message: "Logged out successfully",
  });
};

module.exports = {
  currentUser,
  login,
  logout,
  signup,
};