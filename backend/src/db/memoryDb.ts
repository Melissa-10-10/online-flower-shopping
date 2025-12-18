import type { Order } from '../types.ts';

type MemoryDb = {
  orders: Order[];
};

export const memoryDb: MemoryDb = {
  orders: [],
};



