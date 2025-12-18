import type { Order } from '../types.ts';
import { memoryDb } from '../db/memoryDb.ts';

class OrderRepository {
  async findAll(): Promise<Order[]> {
    return memoryDb.orders;
  }

  async save(order: Order): Promise<void> {
    memoryDb.orders.push(order);
  }
}

export const orderRepository = new OrderRepository();



