export type OrderItem = {
  productId: string;
  quantity: number;
  message?: string;
};

export type OrderInput = {
  customerName: string;
  deliveryDate: string;
  items: OrderItem[];
  deliveryAddress: string;
  contactPhone: string;
  momoPhone: string;
};

export type Order = OrderInput & {
  id: string;
  status: 'pending' | 'paid' | 'delivering' | 'delivered' | 'cancelled';
  createdAt: string;
};



