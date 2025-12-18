import { Router } from 'express';

import { healthRouter } from './health.ts';
import { orderRouter } from './orders.ts';

const router = Router();

router.use('/health', healthRouter);
router.use('/orders', orderRouter);

export default router;



