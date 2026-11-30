import dotenv from "dotenv";

dotenv.config({path: ".env.test", override: true });

if(!process.env.DATABASE_URL?.includes("notes_api_test")) {
    throw new Error("Refusing to run tests: DATABASE_URL is not the test database");
}