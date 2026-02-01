const User = require("../Models/User");
const Department = require("../Models/Department");

/* ================= GET FACULTY DASHBOARD DATA ================= */
exports.getFacultyDashboard = async (req, res) => {
  try {
    const facultyId = req.user.id; // Assuming you have auth middleware
    
    const faculty = await User.findById(facultyId)
      .populate('department')
      .select("-password");
      
    if (!faculty || faculty.role !== "Faculty") {
      return res.status(403).json({ message: "Access denied" });
    }

    // Get basic stats for faculty dashboard
    const totalStudents = await User.countDocuments({ role: "Student", status: "Active" });
    const totalDepartments = await Department.countDocuments();
    
    res.status(200).json({
      faculty: faculty,
      stats: {
        totalStudents,
        totalDepartments
      }
    });
  } catch (err) {
    console.error("Faculty dashboard error:", err);
    res.status(500).json({ message: "Failed to fetch dashboard data" });
  }
};

/* ================= GET FACULTY PROFILE ================= */
exports.getFacultyProfile = async (req, res) => {
  try {
    const facultyId = req.user.id;
    
    const faculty = await User.findById(facultyId)
      .populate('department')
      .select("-password");
      
    if (!faculty || faculty.role !== "Faculty") {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(faculty);
  } catch (err) {
    console.error("Get faculty profile error:", err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

/* ================= UPDATE FACULTY PROFILE ================= */
exports.updateFacultyProfile = async (req, res) => {
  try {
    const facultyId = req.user.id;
    const { name, email, department, departmentName, departmentDescription } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const updateData = { name, email };
    if (department) updateData.department = department;
    if (departmentName) updateData.departmentName = departmentName;
    if (departmentDescription) updateData.departmentDescription = departmentDescription;

    const updatedFaculty = await User.findByIdAndUpdate(
      facultyId,
      updateData,
      { new: true, runValidators: true }
    ).populate('department').select("-password");

    if (!updatedFaculty || updatedFaculty.role !== "Faculty") {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(updatedFaculty);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    console.error("Update faculty profile error:", err);
    res.status(500).json({ message: "Update failed" });
  }
};