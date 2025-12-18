import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

const orderSchema = z.object({
  customerName: z.string().min(1),
  deliveryDate: z.string().min(1),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().positive(),
        message: z.string().optional(),
      }),
    )
    .min(1),
  deliveryAddress: z.string().min(1),
  contactPhone: z.string().min(5),
  momoPhone: z.string().min(9), // MoMo phone number
});

export function validateOrder(req: Request, res: Response, next: NextFunction) {
  const parsed = orderSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }

  res.locals.validatedOrder = parsed.data;
  next();
}



