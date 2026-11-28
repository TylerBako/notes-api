import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "./app.js";

describe('GET /notes', () => {
    it("returns 200 and an array of notes", async () => {
        const res = await request(app).get("/notes")
         expect(res.status).toBe(200)
         expect(Array.isArray(res.body)).toBe(true)
    })
})