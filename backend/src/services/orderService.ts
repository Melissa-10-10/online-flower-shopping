import { v4 as uuid } from 'uuid';

import type { Order, OrderInput } from '../types.ts';
import { orderRepository } from '../repositories/orderRepository.ts';

class OrderService {
  async list(): Promise<Order[]> {
    return orderRepository.findAll();
  }

  async create(input: OrderInput): Promise<Order> {
    const order: Order = {
      id: uuid(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...input,
    };
    await orderRepository.save(order);
    return order;
  }
}

export const orderService = new OrderService();



