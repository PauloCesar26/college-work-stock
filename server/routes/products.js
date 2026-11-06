import { Router } from "express";
import { db } from "../db.js";

export const productsRoutes = Router();

// Lista os produtos com a quantidade cadastrada e a quantidade atual
// (quantidade atual = quantidade cadastrada - o que já foi usado nos pedidos)
productsRoutes.get("/", async (req, res) => {
    const [rows] = await db.query(`
        SELECT 
            p.id,
            p.nome,
            p.quantidade,
            CAST(GREATEST(p.quantidade - COALESCE(SUM(o.quantidade), 0), 0) AS SIGNED) AS quantidadeAtual
        FROM products p
        LEFT JOIN orders o ON o.product_id = p.id
        GROUP BY p.id
        ORDER BY p.nome
    `);
    res.json(rows);
});

productsRoutes.post("/", async (req, res) => {
    const { nome, quantidade } = req.body;
    const [result] = await db.query(
        "INSERT INTO products (nome, quantidade) VALUES (?, ?)",
        [nome, quantidade]
    );
    res.json({ id: result.insertId, nome, quantidade });
});

productsRoutes.put("/:id", async (req, res) => {
    const { nome, quantidade } = req.body;
    await db.query(
        "UPDATE products SET nome = ?, quantidade = ? WHERE id = ?",
        [nome, quantidade, req.params.id]
    );
    res.json({ ok: true });
});

productsRoutes.delete("/:id", async (req, res) => {
    await db.query("DELETE FROM products WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
});
