// API Configuration
// Prefer a relative API base during local dev so Vite can proxy `/api` -> backend.
// Override with VITE_API_URL for PHP backend or deployed environments.
const API_BASE = import.meta.env.VITE_API_URL || '/api';

// Option 2: PHP backend (uncomment when PHP is set up)
// const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
// For XAMPP/WAMP: use 'http://localhost/backend-php/api'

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

export async function createOrder(order: OrderInput): Promise<Order> {
  try {
    // Use /orders for Node.js, /orders.php for PHP
    const endpoint = API_BASE.includes('8000') || API_BASE.includes('backend-php') 
      ? `${API_BASE}/orders.php` 
      : `${API_BASE}/orders`;
      
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error?.fieldErrors || error.error || 'Failed to create order');
    }

    return response.json();
  } catch (err) {
    if (err instanceof TypeError && err.message.includes('fetch')) {
      throw new Error('Cannot connect to server. Please ensure backend is running.');
    }
    throw err;
  }
}

export async function listOrders(): Promise<Order[]> {
  try {
    // Use /orders for Node.js, /orders.php for PHP
    const endpoint = API_BASE.includes('8000') || API_BASE.includes('backend-php') 
      ? `${API_BASE}/orders.php` 
      : `${API_BASE}/orders`;
      
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error('Failed to fetch orders');
    }
    const data = await response.json();
    return data.orders || [];
  } catch (err) {
    if (err instanceof TypeError && err.message.includes('fetch')) {
      throw new Error('Cannot connect to server. Please ensure backend is running.');
    }
    throw err;
  }
}

