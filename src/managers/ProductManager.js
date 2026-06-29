import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_PATH = path.join(__dirname, "../data/products.json");

class ProductManager {
  async readFile() {
    try {
      const data = await fs.readFile(DATA_PATH, "utf-8");
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async writeFile(products) {
    await fs.writeFile(DATA_PATH, JSON.stringify(products, null, 2));
  }

  async getAll(limit) {
    const products = await this.readFile();
    return limit ? products.slice(0, limit) : products;
  }

  async getById(pid) {
    const products = await this.readFile();
    return products.find((p) => p.id === pid) || null;
  }

  async addProduct({ title, description, code, price, status = true, stock, category, thumbnails = [] }) {
    if (!title || !description || !code || !price || !stock || !category) {
      throw new Error("Todos los campos obligatorios deben estar presentes.");
    }
    const products = await this.readFile();
    if (products.some((p) => p.code === code)) {
      throw new Error(`Ya existe un producto con el código ${code}.`);
    }
    const newProduct = {
      id: Date.now().toString(),
      title,
      description,
      code,
      price: Number(price),
      status,
      stock: Number(stock),
      category,
      thumbnails,
    };
    products.push(newProduct);
    await this.writeFile(products);
    return newProduct;
  }

  async updateProduct(pid, updates) {
    const products = await this.readFile();
    const index = products.findIndex((p) => p.id === pid);
    if (index === -1) throw new Error("Producto no encontrado.");
    const { id, ...safeUpdates } = updates;
    products[index] = { ...products[index], ...safeUpdates };
    await this.writeFile(products);
    return products[index];
  }

  async deleteProduct(pid) {
    const products = await this.readFile();
    const index = products.findIndex((p) => p.id === pid);
    if (index === -1) throw new Error("Producto no encontrado.");
    const deleted = products.splice(index, 1);
    await this.writeFile(products);
    return deleted[0];
  }
}

export default new ProductManager();
