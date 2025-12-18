import { Router } from 'express';

import { createOrder, listOrders } from '../controllers/orderController.ts';
import { validateOrder } from '../middleware/validateOrder.ts';

export const orderRouter = Router();

orderRouter.get('/', listOrders);
orderRouter.post('/', validateOrder, createOrder);



