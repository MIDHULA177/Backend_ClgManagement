const express = require("express");
const router = express.Router();
const { getStudentDashboard, getStudentProfile, updateStudentProfile } = require("../Controllers/studentcontroller");

/* ================= STUDENT DASHBOARD ================= */
router.get("/dashboard", getStudentDashboard);

/* ================= STUDENT PROFILE ================= */
router.get("/profile", getStudentProfile);
router.put("/profile", updateStudentProfile);

module.exports = router;