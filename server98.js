const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let students = [];

// Get All Students
app.get("/api/students", (req, res) => {
    res.json(students);
});

// Add Student
app.post("/api/students", (req, res) => {
    const { name, rollNo, department } = req.body;

    const student = {
        id: Date.now(),
        name,
        rollNo,
        department
    };

    students.push(student);

    res.json({
        message: "Student Added Successfully",
        student
    });
});

// Delete Student
app.delete("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);

    students = students.filter(student => student.id !== id);

    res.json({
        message: "Student Deleted Successfully"
    });
});

app.listen(PORT, () => {
    console.log(`Server Running at http://localhost:${PORT}`);
});