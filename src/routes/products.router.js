import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();

// GET /api/products?limit=N
router.get("/", async (req, res) => {
  try {
    const { limit } = req.query;
    const products = await ProductManager.getAll(limit ? Number(limit) : undefined);
    res.json({ status: "success", payload: products });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// GET /api/products/:pid
router.get("/:pid", async (req, res) => {
  try {
    const product = await ProductManager.getById(req.params.pid);
    if (!product) return res.status(404).json({ status: "error", message: "Producto no encontrado." });
    res.json({ status: "success", payload: product });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// POST /api/products — crea y emite por socket
router.post("/", async (req, res) => {
  try {
    const newProduct = await ProductManager.addProduct(req.body);

    // Emitir actualización a todos los clientes conectados
    const io = req.app.locals.io;
    const updated = await ProductManager.getAll();
    io.emit("updateProducts", updated);

    res.status(201).json({ status: "success", payload: newProduct });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
});

// PUT /api/products/:pid
router.put("/:pid", async (req, res) => {
  try {
    const updated = await ProductManager.updateProduct(req.params.pid, req.body);
    res.json({ status: "success", payload: updated });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
});

// DELETE /api/products/:pid — elimina y emite por socket
router.delete("/:pid", async (req, res) => {
  try {
    const deleted = await ProductManager.deleteProduct(req.params.pid);

    // Emitir actualización a todos los clientes conectados
    const io = req.app.locals.io;
    const updated = await ProductManager.getAll();
    io.emit("updateProducts", updated);

    res.json({ status: "success", payload: deleted });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

export default router;
