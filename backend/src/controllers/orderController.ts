import type { Request, Response } from 'express';

import { orderService } from '../services/orderService.ts';

export async function listOrders(_req: Request, res: Response) {
  const orders = await orderService.list();
  res.json({ orders });
}

export async function createOrder(req: Request, res: Response) {
  const payload = res.locals.validatedOrder;
  const order = await orderService.create(payload);
  res.status(201).json(order);
}



