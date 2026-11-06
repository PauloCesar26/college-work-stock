import { Router } from "express";
import { db } from "../db.js";

export const authRoutes = Router();

authRoutes.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const [rows] = await db.query(
        "SELECT id, email FROM users WHERE email = ? AND password = ?",
        [email, password]
    );

    if(rows.length === 0){
        return res.status(401).json({ error: "Email ou senha inválidos" });
    }

    res.json(rows[0]);
});
