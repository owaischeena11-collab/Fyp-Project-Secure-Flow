
const request = require("supertest");
const app = require("../src/server");

describe("SecureFlow Student Management API", () => {

    // GET /
    test("should return API status", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("OK");
    });

    // GET /students
    test("should return all students", async () => {
        const response = await request(app).get("/students");

        expect(response.statusCode).toBe(200);
        expect(response.body.count).toBeGreaterThan(0);
        expect(Array.isArray(response.body.students)).toBe(true);
    });

    // GET /students/1
    test("should return student with valid ID", async () => {
        const response = await request(app).get("/students/1");

        expect(response.statusCode).toBe(200);
        expect(response.body.id).toBe(1);
    });

    // GET /students/99
    test("should return 404 for unknown student", async () => {
        const response = await request(app).get("/students/99");

        expect(response.statusCode).toBe(404);
        expect(response.body.error).toBe("Student not found");
    });

    // POST /students - valid data
    test("should create a new student with valid data", async () => {
        const response = await request(app)
            .post("/students")
            .send({
                name: "Usman",
                department: "Computer Science",
                semester: 7
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully");
        expect(response.body.student.name).toBe("Usman");
        expect(response.body.student.department).toBe("Computer Science");
    });

    // POST /students - invalid data
    test("should reject invalid student data", async () => {
        const response = await request(app)
            .post("/students")
            .send({
                name: "",
                department: "Computer Science",
                semester: 7
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.error).toBeDefined();
    });

});
