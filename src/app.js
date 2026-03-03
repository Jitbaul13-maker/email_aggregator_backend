import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"

const app = express();

// basic config
app.use(cookieParser())
app.use(express.json({ limit: "16kb" }))
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use(express.static("public"))

// cors config
app.use(
    cors(
        {
            origin: process.env.CORS_ORIGIN?.split(",") || `https://localhost:3000`,
            credentials: true,
            methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            allowedHeaders: ["Content-Type", "Authorization"]
        }
    )
)

export { app };
