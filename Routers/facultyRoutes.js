const express = require("express");
const router = express.Router();
const { getFacultyDashboard, getFacultyProfile, updateFacultyProfile } = require("../Controllers/facultycontroller");

/* ================= FACULTY DASHBOARD ================= */
router.get("/dashboard", getFacultyDashboard);

/* ================= FACULTY PROFILE ================= */
router.get("/profile", getFacultyProfile);
router.put("/profile", updateFacultyProfile);

module.exports = router;