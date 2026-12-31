
const express = require("express");

const app = express();

app.use(express.json());

let students = [
    {
        id: 1,
        name: "Owais",
        department: "Computer Science",
        semester: 7
    },
    {
        id: 2,
        name: "Ali",
        department: "Computer Science",
        semester: 6
    },
    {
        id: 3,
        name: "Ahmed",
        department: "Software Engineering",
        semester: 5
    }
];

// API status
app.get("/", (req, res) => {
    res.status(200).json({
        message: "SecureFlow Student Management API is running",
        status: "OK"
    });
});

// Get all students
app.get("/students", (req, res) => {
    res.status(200).json({
        count: students.length,
        students: students
    });
});

// Get student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            error: "Student not found"
        });
    }

    res.status(200).json(student);
});

// Create a new student
app.post("/students", (req, res) => {
    const { name, department, semester } = req.body;

    // Validate required fields
    if (
        typeof name !== "string" ||
        name.trim() === "" ||
        typeof department !== "string" ||
        department.trim() === "" ||
        !Number.isInteger(semester) ||
        semester < 1 ||
        semester > 8
    ) {
        return res.status(400).json({
            error: "Invalid student data. Provide a valid name, department and semester (1-8)."
        });
    }

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: name.trim(),
        department: department.trim(),
        semester: semester
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student created successfully",
        student: newStudent
    });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;

