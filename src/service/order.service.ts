import path from "path";
import fs from "fs/promises";
import type { Order } from "../types";
const DB_PATH = path.join(process.cwd(), "db", "data.json");
// console.log(DB_PATH);
class OrderService {
  // readData, writeData
  private async readData(): Promise<Order[]> {
    try {
      const data = await fs.readFile(DB_PATH, "utf-8");
      // console.log(data);
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  private async writeData(data: Order[]) {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
  }

  //GET
  async get() {
    const data = await this.readData();
    return data;
  }

  // GET by id
  async getById(id: string) {
    const data = await this.readData();
    return data.find((order) => order.id === id) || null;
  }

  // Create
  async create(order: Omit<Order, "id">) {
    const data = await this.readData();

    const newOrder = {
      ...order,
      id: String(Math.floor(Math.random() * 100)),
    };

    data.push(newOrder);
    await this.writeData(data);
  }

  async update(id: string, updates: Partial<Order>): Promise<Order | null> {
    const data = await this.readData();
    const index = data.findIndex((order) => order.id === id);
    if (index === -1) {
      return null;
    }
    data[index] = {
      ...data[index],
      ...updates,
    } as Order;
    await this.writeData(data);
    return data[index];
  }
  // delete
  async delete(id: string) {
    const data = await this.readData();
    const index = data.findIndex((order) => order.id === id);
    if (index === -1) return false;
    data.splice(index, 1);

    await this.writeData(data);
    return true;
  }
}
export const orderService = new OrderService();
// await orderService.readData();

// await orderService.create({
//   customer: "Tanbir Ahamed",
//   food: "Pizza",
//   price: 1243,
//   quantity: 2,
// });

// console.log(await orderService.getById("6"));


