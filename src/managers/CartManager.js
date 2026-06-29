import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_PATH = path.join(__dirname, "../data/carts.json");

class CartManager {
  async readFile() {
    try {
      const data = await fs.readFile(DATA_PATH, "utf-8");
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async writeFile(carts) {
    await fs.writeFile(DATA_PATH, JSON.stringify(carts, null, 2));
  }

  async createCart() {
    const carts = await this.readFile();
    const newCart = { id: Date.now().toString(), products: [] };
    carts.push(newCart);
    await this.writeFile(carts);
    return newCart;
  }

  async getCartById(cid) {
    const carts = await this.readFile();
    return carts.find((c) => c.id === cid) || null;
  }

  async addProductToCart(cid, pid) {
    const carts = await this.readFile();
    const cart = carts.find((c) => c.id === cid);
    if (!cart) throw new Error("Carrito no encontrado.");

    const existing = cart.products.find((p) => p.product === pid);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.products.push({ product: pid, quantity: 1 });
    }
    await this.writeFile(carts);
    return cart;
  }
}

export default new CartManager();
