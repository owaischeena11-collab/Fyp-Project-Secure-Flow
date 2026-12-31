
const express = require("express");

const app = express();

app.use(express.json());

// Sample student database
const students = [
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

// Route 1: API Status
app.get("/", (req, res) => {
    res.status(200).json({
        message: "SecureFlow Student Management API is running",
        status: "OK"
    });
});

// Route 2: Get All Students
app.get("/students", (req, res) => {
    res.status(200).json({
        count: students.length,
        students: students
    });
});

// Route 3: Get Student By ID
app.get("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(
        (student) => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            error: "Student not found"
        });
    }

    res.status(200).json(student);
});

// Server configuration
const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

// Export app for automated testing
module.exports = app;
