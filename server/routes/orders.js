import { Router } from "express";
import { db } from "../db.js";

export const ordersRoutes = Router();

ordersRoutes.get("/", async (req, res) => {
    const [rows] = await db.query(`
        SELECT o.id, o.nome_cliente, o.quantidade, o.status, p.nome AS produto
        FROM orders o
        JOIN products p ON p.id = o.product_id
        ORDER BY o.id
    `);
    res.json(rows);
});

// Cria o pedido: só deixa pedir se tiver estoque atual suficiente.
// O estoque é subtraído automaticamente, pois a quantidade atual
// do produto é calculada com base nos pedidos feitos.
ordersRoutes.post("/", async (req, res) => {
    const { nome_cliente, product_id, quantidade } = req.body;

    const [[product]] = await db.query(`
        SELECT CAST(p.quantidade - COALESCE(SUM(o.quantidade), 0) AS SIGNED) AS quantidadeAtual
        FROM products p
        LEFT JOIN orders o ON o.product_id = p.id
        WHERE p.id = ?
        GROUP BY p.id
    `, [product_id]);

    if(!product || product.quantidadeAtual < quantidade){
        return res.status(400).json({ error: "Estoque insuficiente" });
    }

    const [result] = await db.query(
        "INSERT INTO orders (nome_cliente, product_id, quantidade) VALUES (?, ?, ?)",
        [nome_cliente, product_id, quantidade]
    );
    res.json({ id: result.insertId });
});

ordersRoutes.put("/:id", async (req, res) => {
    await db.query("UPDATE orders SET status = ? WHERE id = ?", [req.body.status, req.params.id]);
    res.json({ ok: true });
});

ordersRoutes.delete("/:id", async (req, res) => {
    await db.query("DELETE FROM orders WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
});

// Apaga todos os pedidos (botão "Excluir pedidos")
ordersRoutes.delete("/", async (req, res) => {
    await db.query("DELETE FROM orders");
    res.json({ ok: true });
});
