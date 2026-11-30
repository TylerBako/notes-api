import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "./app.js";
import { beforeEach } from "vitest";
import { prisma } from "./prisma.js"

beforeEach(async () =>  {
    await prisma.notes.deleteMany();
})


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


describe("POST /notes", () => {
    it("returns a 201 when it posts successfully", async () => {
        const res= await request(app).post("/notes").send({ title: "Test", body: "Hello"})
        expect(res.status).toBe(201)
        expect(res.body.title).toBe("Test")
        expect(res.body.tag).toBe("general")
    })

    it("Returns a 400  when the title is missing", async () => {
        const res = await request(app).post("/notes").send({body: "Hello"})
        expect(res.status).toBe(400)
        expect(res.body.error).toBe("Invalid note")
    })
})

describe("PATCH /notes/:id", () => {
it("updates only the fields you send", async () => {
    const note = await prisma.notes.create({ data: {title: "Original", body: "Text"}});
    const res = await request(app).patch(`/notes/${note.id}`).send({tag: "important"})
    expect(res.status).toBe(200);
    expect(res.body.tag).toBe("important");
    expect(res.body.title).toBe("Original");
})

it("Returns 400 when there is nothing to update", async () => {
    const note = await prisma.notes.create({ data: {title: "Test 2", body: "Text"}});
    const res = await request(app).patch(`/notes/${note.id}`).send({});
    expect(res.status).toBe(400)
    expect(res.body.error).toBe("Nothing to update")
})

it("Returns 404 as the note doesn't exist", async () => {
    const res = await request(app).patch("/notes/999999").send({title: "x"})
    expect(res.status).toBe(404)
    expect(res.body.error).toBe("No existing note")
})
})

describe("DELETE /notes/:id", () => {
    it("Returns 204 when it deletes a note", async () => {
        const note = await prisma.notes.create({ data: {title: "Delete test", body: "Test text"}});
        const res = await request(app).delete(`/notes/${note.id}`)
        expect(res.status).toBe(204)
        const check = await request(app).get(`/notes/${note.id}`)
        expect(check.status).toBe(404)
    })

    it("Returns 404 when the note doesn't exist", async () => {
        const res = await request(app).delete("/notes/999999")
        expect(res.status).toBe(404)
        expect(res.body.error).toBe("No existing note");
    })
})