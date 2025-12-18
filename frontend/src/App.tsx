import { useMemo, useState } from 'react';
import { CheckoutForm } from './components/CheckoutForm.tsx';
import { Cart } from './components/Cart.tsx';
import { FlowerCard } from './components/FlowerCard.tsx';
import { Header } from './components/Header.tsx';
import { catalog } from './types.ts';

function formatRwf(value: number) {
  return new Intl.NumberFormat('en-RW', {
    style: 'currency',
    currency: 'RWF',
    minimumFractionDigits: 0,
  }).format(value);
}

function App() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showCheckout, setShowCheckout] = useState(true); // Show checkout first
  const [showHome, setShowHome] = useState(false); // Show home after order
  const [orderSuccess, setOrderSuccess] = useState(false);

  const total = useMemo(
    () =>
      Object.entries(cart).reduce((acc, [id, qty]) => {
        const item = catalog.find((c) => c.id === id);
        return acc + (item ? item.priceRwf * qty : 0);
      }, 0),
    [cart],
  );

  const getItemName = (id: string) => {
    return catalog.find((c) => c.id === id)?.name || id;
  };

  const handleCheckoutSuccess = () => {
    setOrderSuccess(true);
    setCart({});
    // Redirect to home page after order
    setTimeout(() => {
      setShowCheckout(false);
      setShowHome(true);
      setOrderSuccess(false);
    }, 2000);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) => {
      const next = { ...prev };
      const newQty = (next[id] || 0) + delta;
      if (newQty <= 0) {
        delete next[id];
      } else {
        next[id] = newQty;
      }
      return next;
    });
  };

  const handleAddToCart = (id: string) => {
    handleUpdateQuantity(id, 1);
  };

  return (
    <main
      style={{
        fontFamily: 'Inter, system-ui, sans-serif',
        margin: '0 auto',
        maxWidth: 1200,
        padding: '2rem',
        background:
          'radial-gradient(circle at 20% 20%, #ffeef6, transparent 35%), radial-gradient(circle at 80% 0%, #e7f6ff, transparent 35%)',
        minHeight: '100vh',
      }}
    >
      <Header cartItemCount={Object.values(cart).reduce((sum, qty) => sum + qty, 0)} />

      {/* Show checkout first, then home after order */}
      {showCheckout && !showHome ? (
        <CheckoutForm
          cart={cart}
          onSuccess={handleCheckoutSuccess}
          onCancel={() => {
            // Allow going to home to add items
            setShowCheckout(false);
            setShowHome(true);
          }}
          getItemName={getItemName}
        />
      ) : (
        <>
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '2rem' }}>Featured Bouquets</h2>
              <span style={{ color: '#6b7280', fontSize: '0.95rem' }}>Prices in Rwandan Francs (RWF)</span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {catalog.map((item) => (
                <FlowerCard key={item.id} item={item} onAddToCart={() => handleAddToCart(item.id)} formatRwf={formatRwf} />
              ))}
            </div>
          </section>

          <Cart
            cart={cart}
            catalog={catalog}
            total={total}
            onUpdateQuantity={handleUpdateQuantity}
            onCheckout={() => {
              setShowHome(false);
              setShowCheckout(true);
            }}
            formatRwf={formatRwf}
          />
        </>
      )}

      {orderSuccess && (
        <div
          style={{
            position: 'fixed',
            top: '2rem',
            right: '2rem',
            padding: '1.5rem 2rem',
            background: '#10b981',
            color: '#fff',
            borderRadius: 12,
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
            zIndex: 1000,
            animation: 'slideIn 0.3s ease-out',
            fontSize: '1.1rem',
            fontWeight: 600,
          }}
        >
          ✅ Order placed successfully!
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </main>
  );
}

export default App;



