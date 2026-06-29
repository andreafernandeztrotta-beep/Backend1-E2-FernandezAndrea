import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();

// GET / → home.handlebars con lista estática de productos
router.get("/", async (req, res) => {
  try {
    const products = await ProductManager.getAll();
    res.render("home", {
      title: "Catálogo de Servicios — Akkü Studio Lab",
      products,
    });
  } catch (error) {
    res.status(500).send("Error al cargar los productos.");
  }
});

// GET /realtimeproducts → realTimeProducts.handlebars con websocket
router.get("/realtimeproducts", async (req, res) => {
  try {
    res.render("realTimeProducts", {
      title: "Productos en Tiempo Real — Akkü Studio Lab",
    });
  } catch (error) {
    res.status(500).send("Error al cargar la vista.");
  }
});

export default router;
