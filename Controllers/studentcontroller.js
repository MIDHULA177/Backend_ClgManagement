const User = require("../Models/User");
const Department = require("../Models/Department");

/* ================= GET STUDENT DASHBOARD DATA ================= */
exports.getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.user.id; // Assuming you have auth middleware
    
    const student = await User.findById(studentId).select("-password");
    if (!student || student.role !== "Student") {
      return res.status(403).json({ message: "Access denied" });
    }

    // Get basic stats for student dashboard
    const totalFaculty = await User.countDocuments({ role: "Faculty", status: "Active" });
    const totalDepartments = await Department.countDocuments();
    
    res.status(200).json({
      student: student,
      stats: {
        totalFaculty,
        totalDepartments
      }
    });
  } catch (err) {
    console.error("Student dashboard error:", err);
    res.status(500).json({ message: "Failed to fetch dashboard data" });
  }
};

/* ================= GET STUDENT PROFILE ================= */
exports.getStudentProfile = async (req, res) => {
  try {
    const studentId = req.user.id;
    
    const student = await User.findById(studentId).select("-password");
    if (!student || student.role !== "Student") {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(student);
  } catch (err) {
    console.error("Get student profile error:", err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

/* ================= UPDATE STUDENT PROFILE ================= */
exports.updateStudentProfile = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const updatedStudent = await User.findByIdAndUpdate(
      studentId,
      { name, email },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedStudent || updatedStudent.role !== "Student") {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(updatedStudent);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    console.error("Update student profile error:", err);
    res.status(500).json({ message: "Update failed" });
  }
};