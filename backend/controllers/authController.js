const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { randomUUID } = require("crypto");
const store = require("../models/userStore");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STUDENT_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9-]{3,19}$/;
const VALID_SEMESTERS = ["1", "2", "3", "4", "5", "6", "7", "8"];

function publicUser(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    studentId: user.studentId,
    semester: user.semester,
    createdAt: user.createdAt,
  };
}

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

function validateSignup(body) {
  const errors = {};
  const fullName = String(body.fullName || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const studentId = String(body.studentId || "").trim();
  const password = String(body.password || "");
  const confirmPassword = String(body.confirmPassword || "");
  const semester = String(body.semester || "").trim();

  if (!fullName || fullName.length < 3) {
    errors.fullName = "Enter your full name as it appears on your records.";
  }
  if (!email) {
    errors.email = "An email address is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!studentId) {
    errors.studentId = "Student ID is required.";
  } else if (!STUDENT_ID_PATTERN.test(studentId)) {
    errors.studentId =
      "Use 4–20 letters or numbers. Hyphens are allowed (e.g. CS-21084).";
  }
  if (!password) {
    errors.password = "Choose a password.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  } else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    errors.password = "Password must include at least one letter and one number.";
  }
  if (!confirmPassword) {
    errors.confirmPassword = "Confirm your password.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }
  if (!VALID_SEMESTERS.includes(semester)) {
    errors.semester = "Select your current semester.";
  }

  return {
    errors,
    values: { fullName, email, studentId, password, semester },
  };
}

async function signup(req, res) {
  try {
    const { errors, values } = validateSignup(req.body || {});
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: "Please correct the form.", errors });
    }

    if (store.findByEmail(values.email)) {
      return res.status(409).json({
        message: "An account with this email already exists.",
        errors: { email: "This email is already registered." },
      });
    }

    if (store.findByStudentId(values.studentId)) {
      return res.status(409).json({
        message: "This student ID is already registered.",
        errors: { studentId: "This student ID is already in use." },
      });
    }

    const passwordHash = await bcrypt.hash(values.password, 10);
    const user = store.createUser({
      id: randomUUID(),
      fullName: values.fullName,
      email: values.email,
      studentId: values.studentId.toUpperCase(),
      semester: values.semester,
      passwordHash,
      createdAt: new Date().toISOString(),
    });

    return res.status(201).json({
      message: "Account created. You may now sign in.",
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Could not create the account." });
  }
}

async function login(req, res) {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const user = store.findByEmail(email);
    if (!user) {
      return res.status(401).json({
        message: "Incorrect email or password.",
      });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({
        message: "Incorrect email or password.",
      });
    }

    const token = signToken(user);
    return res.json({
      message: "Signed in successfully.",
      token,
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Could not sign you in." });
  }
}

async function me(req, res) {
  try {
    const user = store.findById(req.user.id);
    if (!user) {
      return res.status(401).json({ message: "Account not found." });
    }
    return res.json({ user: publicUser(user) });
  } catch (error) {
    console.error("Me error:", error);
    return res.status(500).json({ message: "Could not load your profile." });
  }
}

module.exports = { signup, login, me };
