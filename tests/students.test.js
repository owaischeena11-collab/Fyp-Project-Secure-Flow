
const request = require("supertest");
const app = require("../src/server");

describe("SecureFlow Student Management API", () => {

    test("should return API status", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("OK");
    });

    test("should return all students", async () => {
        const response = await request(app).get("/students");

        expect(response.statusCode).toBe(200);
        expect(response.body.count).toBeGreaterThan(0);
        expect(Array.isArray(response.body.students)).toBe(true);
    });

    test("should return student with valid ID", async () => {
        const response = await request(app).get("/students/1");

        expect(response.statusCode).toBe(200);
        expect(response.body.id).toBe(1);
    });

    test("should return 404 for unknown student", async () => {
        const response = await request(app).get("/students/99");

        expect(response.statusCode).toBe(404);
        expect(response.body.error).toBe("Student not found");
    });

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
    });

    test("should reject an empty student name", async () => {
        const response = await request(app)
            .post("/students")
            .send({
                name: "",
                department: "Computer Science",
                semester: 7
            });

        expect(response.statusCode).toBe(400);
    });

    test("should reject a missing student name", async () => {
        const response = await request(app)
            .post("/students")
            .send({
                department: "Computer Science",
                semester: 7
            });

        expect(response.statusCode).toBe(400);
    });

    test("should reject an empty department", async () => {
        const response = await request(app)
            .post("/students")
            .send({
                name: "Usman",
                department: "",
                semester: 7
            });

        expect(response.statusCode).toBe(400);
    });

    test("should reject semester below 1", async () => {
        const response = await request(app)
            .post("/students")
            .send({
                name: "Usman",
                department: "Computer Science",
                semester: 0
            });

        expect(response.statusCode).toBe(400);
    });

    test("should reject semester above 8", async () => {
        const response = await request(app)
            .post("/students")
            .send({
                name: "Usman",
                department: "Computer Science",
                semester: 9
            });

        expect(response.statusCode).toBe(400);
    });

    test("should reject a non-numeric semester", async () => {
        const response = await request(app)
            .post("/students")
            .send({
                name: "Usman",
                department: "Computer Science",
                semester: "seven"
            });

        expect(response.statusCode).toBe(400);
    });

});
