import { useState } from 'react';
import { createOrder, type OrderItem } from '../api.ts';

type CheckoutFormProps = {
  cart: Record<string, number>;
  onSuccess: () => void;
  onCancel: () => void;
  getItemName: (id: string) => string;
};

export function CheckoutForm({ cart, onSuccess, onCancel, getItemName }: CheckoutFormProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    deliveryDate: '',
    deliveryAddress: '',
    contactPhone: '',
    momoPhone: '0791352816', // Default MoMo number
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cartItems = Object.entries(cart);
  const isEmpty = cartItems.length === 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEmpty) {
      setError('Please add items to cart first');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    const items: OrderItem[] = cartItems.map(([productId, quantity]) => ({
      productId,
      quantity,
    }));

    try {
      await createOrder({
        ...formData,
        items,
        momoPhone: formData.momoPhone,
      });
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create order');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isEmpty) {
    return (
      <div
        style={{
          background: '#fff',
          borderRadius: 14,
          padding: '2rem',
          boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
          maxWidth: 500,
          margin: '2rem auto',
          textAlign: 'center',
        }}
      >
        <h2 style={{ margin: '0 0 1rem' }}>Checkout</h2>
        <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
          Your cart is empty. Add beautiful bouquets to proceed with checkout.
        </p>
        <button
          onClick={onCancel}
          style={{
            padding: '0.75rem 2rem',
            borderRadius: 8,
            border: 'none',
            background: 'linear-gradient(135deg, #f472b6, #f59e0b)',
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          Browse Flowers →
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        padding: '1.5rem',
        background: '#fff',
        borderRadius: 14,
        boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
        maxWidth: 500,
        margin: '2rem auto',
      }}
    >
      <h2 style={{ margin: 0 }}>Checkout</h2>
      
      <div style={{ padding: '0.75rem', background: '#f3f4f6', borderRadius: 8, marginBottom: '0.5rem' }}>
        <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600 }}>Order Summary:</p>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.5rem', fontSize: '0.9rem' }}>
          {cartItems.map(([id, qty]) => (
            <li key={id}>{getItemName(id)} × {qty}</li>
          ))}
        </ul>
      </div>

      {error && (
        <div style={{ padding: '0.75rem', background: '#fee2e2', color: '#991b1b', borderRadius: 8 }}>
          {error}
        </div>
      )}

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
          Full Name *
        </label>
        <input
          type="text"
          required
          value={formData.customerName}
          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: 8,
            border: '1px solid #d1d5db',
            fontSize: '1rem',
          }}
        />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
          Phone Number *
        </label>
        <input
          type="tel"
          required
          value={formData.contactPhone}
          onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
          placeholder="+250788123456"
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: 8,
            border: '1px solid #d1d5db',
            fontSize: '1rem',
          }}
        />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
          Delivery Address *
        </label>
        <textarea
          required
          value={formData.deliveryAddress}
          onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
          placeholder="KG 123 St, Kigali"
          rows={3}
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: 8,
            border: '1px solid #d1d5db',
            fontSize: '1rem',
            fontFamily: 'inherit',
          }}
        />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
          Delivery Date *
        </label>
        <input
          type="date"
          required
          value={formData.deliveryDate}
          onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
          min={new Date().toISOString().split('T')[0]}
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: 8,
            border: '1px solid #d1d5db',
            fontSize: '1rem',
          }}
        />
      </div>

      <div style={{ padding: '1rem', background: '#f0f9ff', borderRadius: 8, border: '2px solid #0ea5e9' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 700, color: '#0c4a6e' }}>
          💳 Mobile Money (MoMo) Payment *
        </label>
        <input
          type="tel"
          required
          value={formData.momoPhone}
          onChange={(e) => setFormData({ ...formData, momoPhone: e.target.value })}
          placeholder="0791352816"
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: 8,
            border: '1px solid #0ea5e9',
            fontSize: '1rem',
            fontWeight: 600,
          }}
        />
        <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem', color: '#075985' }}>
          Payment will be processed via Mobile Money. Please ensure your MoMo account is active.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: 8,
            border: '1px solid #d1d5db',
            background: '#fff',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            fontWeight: 600,
          }}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: 8,
            border: 'none',
            background: isSubmitting ? '#9ca3af' : '#16a34a',
            color: '#fff',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            fontWeight: 700,
          }}
        >
          {isSubmitting ? 'Submitting...' : 'Place Order'}
        </button>
      </div>
    </form>
  );
}

