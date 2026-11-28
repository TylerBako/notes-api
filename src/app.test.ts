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

describe("GET /notes/:id", () => {
      it("returns a 404 when the note doesn't exist", async () => {
        const res = await request(app).get("/notes/999999")
        expect(res.status).toBe(404)
        expect(res.body.error).toBe("No note was found")
    })

    it("returns 400 when the id isn't a whole number", async () => {
        const res = await request(app).get("/notes/banana")
        expect(res.status).toBe(400)
        expect(res.body.error).toBe("Incorrect format")
    })
})