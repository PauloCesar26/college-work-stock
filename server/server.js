import express from "express";
import cors from "cors";
import { authRoutes } from "./routes/auth.js";
import { productsRoutes } from "./routes/products.js";
import { ordersRoutes } from "./routes/orders.js";
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/orders", ordersRoutes);

// Qualquer erro do banco cai aqui
app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({ error: error.message });
});

app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000");
});
