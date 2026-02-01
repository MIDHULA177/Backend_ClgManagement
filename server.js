require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const signupRouter = require("./Routers/signuprouter");
const loginRouter = require("./Routers/loginrouter");
const adminRoutes = require("./Routers/adminRoutes");
const facultyRoutes = require("./Routers/facultyRoutes");
const studentRoutes = require("./Routers/studentRoutes");

const app = express();

// Middlewares
app.use(cors({
  origin: [
    "http://localhost:5173", // Vite frontend (development)
    "http://localhost:3000", // React CRA (development)
    "https://midhula.netlify.app" // Production frontend URL
  ],
  credentials: true
}));

app.use(express.json());

// Routes
app.use("/api/user", signupRouter);
app.use("/api/user", loginRouter);
app.use("/api/admin", adminRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/student", studentRoutes);

// Environment validation
if (!process.env.MONGO_URL) {
  console.error("MONGO_URL environment variable is required");
  process.exit(1);
}

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET environment variable is required");
  process.exit(1);
}

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => {
    console.error("DB Connection Error:", err);
    process.exit(1);
  });

// Global error handler
app.use((err, req, res, next) => {
  console.error("Global Error:", err.message);
  
  if (process.env.NODE_ENV === 'production') {
    res.status(500).json({ message: "Something went wrong!" });
  } else {
    res.status(500).json({ message: "Internal Server Error", error: err.message });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));