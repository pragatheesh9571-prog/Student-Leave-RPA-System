const Student = require("../models/Student");

// Register Student
const registerStudent = async (req, res) => {
  try {
    const {
      rollNo,
      name,
      department,
      year,
      section,
      parentName,
      parentMobile,
      facultyId
    } = req.body;

    // Check existing student
    const studentExists = await Student.findOne({ rollNo });

    if (studentExists) {
      return res.status(400).json({
        success: false,
        message: "Student already exists"
      });
    }

    const student = await Student.create({
      rollNo,
      name,
      department,
      year,
      section,
      parentName,
      parentMobile,
      facultyId
    });

    res.status(201).json({
      success: true,
      message: "Student Registered Successfully",
      student
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  registerStudent
};