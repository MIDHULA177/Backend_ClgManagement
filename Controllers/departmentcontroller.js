const Department = require("../Models/Department");
const mongoose = require("mongoose");

exports.getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.find();
    res.status(200).json(departments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch departments" });
  }
};

exports.createDepartment = async (req, res) => {
  try {
    const { name, code, description, status } = req.body;
    
    console.log("=== DEPARTMENT CREATION DEBUG ===");
    console.log("Request body:", req.body);
    console.log("Name:", name, "Type:", typeof name);
    console.log("Code:", code, "Type:", typeof code);
    console.log("Description:", description, "Type:", typeof description);

    if (!name || !code || !description) {
      console.log("❌ Missing required fields");
      return res.status(400).json({ message: "Name, code, and description are required" });
    }

    // Check existing departments
    console.log("Checking for existing department with name:", name.toLowerCase().trim());
    const existingDept = await Department.findOne({ name: name.toLowerCase().trim() });
    if (existingDept) {
      console.log("❌ Department already exists:", existingDept);
      return res.status(400).json({ message: "Department name already exists" });
    }
    console.log("✅ No existing department found");

    const newDepartment = new Department({
      name,
      code,
      description,
      status: status || "Active"
    });

    console.log("Attempting to save:", newDepartment);
    await newDepartment.save();
    console.log("✅ Department created successfully:", newDepartment);
    res.status(201).json(newDepartment);
  } catch (err) {
    console.log("❌ CREATE DEPARTMENT ERROR:");
    console.log("Error code:", err.code);
    console.log("Error message:", err.message);
    console.log("Full error:", err);
    
    if (err.code === 11000) {
      return res.status(400).json({ message: "Department name already exists" });
    }
    res.status(500).json({ message: "Failed to create department", error: err.message });
  }
};

exports.updateDepartment = async (req, res) => {
  try {
    console.log("=== DEPARTMENT UPDATE DEBUG ===");
    console.log("Department ID:", req.params.id);
    console.log("Update data:", req.body);

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      console.log("❌ Invalid department ID");
      return res.status(400).json({ message: "Invalid department ID" });
    }

    // Check if department exists before update
    const existingDept = await Department.findById(req.params.id);
    if (!existingDept) {
      console.log("❌ Department not found before update");
      return res.status(404).json({ message: "Department not found" });
    }
    console.log("✅ Department found:", existingDept);

    const updatedDepartment = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedDepartment) {
      console.log("❌ Department not found after update");
      return res.status(404).json({ message: "Department not found" });
    }

    console.log("✅ Department updated successfully:", updatedDepartment);
    res.status(200).json(updatedDepartment);
  } catch (err) {
    console.log("❌ UPDATE DEPARTMENT ERROR:");
    console.log("Error code:", err.code);
    console.log("Error message:", err.message);
    console.log("Full error:", err);
    
    if (err.code === 11000) {
      return res.status(400).json({ message: "Department name already exists" });
    }
    res.status(500).json({ message: "Update failed", error: err.message });
  }
};

exports.deleteDepartment = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid department ID" });
    }

    const deletedDepartment = await Department.findByIdAndDelete(req.params.id);

    if (!deletedDepartment) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.status(200).json({ message: "Department deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};