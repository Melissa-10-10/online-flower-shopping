import type { CatalogItem } from '../types.ts';

type CartProps = {
  cart: Record<string, number>;
  catalog: CatalogItem[];
  total: number;
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
  formatRwf: (value: number) => string;
};

export function Cart({ cart, catalog, total, onUpdateQuantity, onCheckout, formatRwf }: CartProps) {
  const cartItems = Object.entries(cart);

  return (
    <section
      style={{
        marginTop: '2.5rem',
        background: '#fff',
        borderRadius: 14,
        padding: '1.5rem',
        boxShadow: '0 8px 20px rgba(0,0,0,0.05)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0 }}>Shopping Cart</h2>
        {cartItems.length > 0 && (
          <span
            style={{
              background: '#f472b6',
              color: '#fff',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 700,
            }}
          >
            {cartItems.reduce((sum, [, qty]) => sum + qty, 0)}
          </span>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
          <p style={{ margin: 0, fontSize: '1.1rem' }}>Your cart is empty</p>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem' }}>Add beautiful bouquets to get started!</p>
        </div>
      ) : (
        <>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            {cartItems.map(([id, qty]) => {
              const item = catalog.find((c) => c.id === id);
              if (!item) return null;
              return (
                <li
                  key={id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem',
                    borderBottom: '1px solid #f1f1f1',
                    background: '#fafafa',
                    borderRadius: 8,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{item.name}</div>
                    <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                      {formatRwf(item.priceRwf)} × {qty} = {formatRwf(item.priceRwf * qty)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: '#fff',
                        padding: '0.25rem',
                        borderRadius: 8,
                        border: '1px solid #e5e7eb',
                      }}
                    >
                      <button
                        onClick={() => onUpdateQuantity(id, -1)}
                        style={{
                          padding: '0.4rem 0.6rem',
                          borderRadius: 6,
                          border: 'none',
                          background: '#f3f4f6',
                          cursor: 'pointer',
                          fontWeight: 700,
                          fontSize: '1rem',
                          minWidth: '32px',
                        }}
                      >
                        −
                      </button>
                      <span style={{ minWidth: '24px', textAlign: 'center', fontWeight: 600 }}>{qty}</span>
                      <button
                        onClick={() => onUpdateQuantity(id, 1)}
                        style={{
                          padding: '0.4rem 0.6rem',
                          borderRadius: 6,
                          border: 'none',
                          background: '#f3f4f6',
                          cursor: 'pointer',
                          fontWeight: 700,
                          fontSize: '1rem',
                          minWidth: '32px',
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '1.5rem',
              paddingTop: '1.5rem',
              borderTop: '2px solid #e5e7eb',
            }}
          >
            <div>
              <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>Total</p>
              <p style={{ margin: '0.25rem 0 0', fontWeight: 700, fontSize: '1.5rem', color: '#111827' }}>
                {formatRwf(total)}
              </p>
            </div>
            <button
              onClick={onCheckout}
              style={{
                padding: '0.85rem 2rem',
                borderRadius: 10,
                border: 'none',
                background: '#16a34a',
                color: '#fff',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 6px 14px rgba(22,163,74,0.25)',
                fontSize: '1rem',
                transition: 'transform 0.1s ease, box-shadow 0.1s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.boxShadow = '0 8px 18px rgba(22,163,74,0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 6px 14px rgba(22,163,74,0.25)';
              }}
            >
              Proceed to Checkout →
            </button>
          </div>
        </>
      )}
    </section>
  );
}



