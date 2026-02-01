const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      validate: {
        validator: function(v) {
          return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v);
        },
        message: 'Invalid email format'
      }
    },

    password: {
      type: String,
      required: true,
      minlength: 6
    },

    role: {
      type: String,
      enum: ["Admin", "Student", "Faculty"],
      default: "Student"
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    },

    // Department fields for Faculty
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: function() {
        return this.role === "Faculty";
      }
    },

    departmentName: {
      type: String,
      required: function() {
        return this.role === "Faculty";
      }
    },

    departmentDescription: {
      type: String,
      required: function() {
        return this.role === "Faculty";
      }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
