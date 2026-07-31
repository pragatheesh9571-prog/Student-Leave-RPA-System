const express = require("express");
const router = express.Router();

const {
  registerStudent
} = require("../controllers/studentController");

// Test Route
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Student API Working Successfully"
  });
});

// Register Student
router.post("/register", registerStudent);

module.exports = router;