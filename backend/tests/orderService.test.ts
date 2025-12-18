import { orderService } from '../src/services/orderService.ts';
import { memoryDb } from '../src/db/memoryDb.ts';

describe('orderService', () => {
  beforeEach(() => {
    memoryDb.orders.length = 0;
  });

  it('creates an order with an id and timestamp', async () => {
    const order = await orderService.create({
      customerName: 'Alice',
      deliveryDate: '2025-12-24',
      items: [{ productId: 'rose', quantity: 12 }],
      deliveryAddress: '123 Rose St',
      contactPhone: '555-1234',
    });

    expect(order.id).toBeDefined();
    expect(order.createdAt).toBeDefined();
    expect(order.status).toBe('pending');
    expect(memoryDb.orders).toHaveLength(1);
  });
});



