
const request = require("supertest");

const app = require("../src/server");

describe("SecureFlow Student Management API", () => {

    test("GET / should return API status", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("OK");

    });

    test("GET /students should return all students", async () => {

        const response = await request(app).get("/students");

        expect(response.statusCode).toBe(200);
        expect(response.body.count).toBe(3);
        expect(response.body.students.length).toBe(3);

    });

    test("GET /students/1 should return student details", async () => {

        const response = await request(app).get("/students/1");

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe("Owais");

    });

    test("GET /students/99 should return 404", async () => {

        const response = await request(app).get("/students/99");

        expect(response.statusCode).toBe(404);
        expect(response.body.error).toBe("Student not found");

    });

});
