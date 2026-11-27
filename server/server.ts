import "dotenv/config";

import Fastify from "fastify";
import cors from "@fastify/cors";

import db from "./config/database.js";

const app = Fastify({
    logger: true
});

// CORS
await app.register(cors, {
    origin: "http://localhost:5173"
});

// Route utama
app.get("/", async () => {
    return {
        message: "Backend Fastify berhasil dijalankan!"
    };
});

// Pemeriksaan database
app.get("/database", async (request, reply) => {
    try {
        await db.query("SELECT 1");

        return {
            status: "success",
            message: "MySQL berhasil terhubung!"
        };

    } catch (error) {
        app.log.error(error);

        return reply.status(500).send({
            status: "error",
            message: "Koneksi database gagal"
        });
    }
});

// Menjalankan server
const start = async () => {
    try {
        await app.listen({
            port: Number(process.env.PORT) || 3000,
            host: "0.0.0.0"
        });

    } catch (error) {
        app.log.error(error);
        process.exit(1);
    }
};

start();