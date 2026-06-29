import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const cart = await CartManager.createCart();
    res.status(201).json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

router.get("/:cid", async (req, res) => {
  try {
    const cart = await CartManager.getCartById(req.params.cid);
    if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado." });
    res.json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

router.post("/:cid/product/:pid", async (req, res) => {
  try {
    const cart = await CartManager.addProductToCart(req.params.cid, req.params.pid);
    res.json({ status: "success", payload: cart });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

export default router;
