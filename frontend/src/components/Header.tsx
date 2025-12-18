type HeaderProps = {
  cartItemCount: number;
};

export function Header({ cartItemCount }: HeaderProps) {
  return (
    <header
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        marginBottom: '2.5rem',
        textAlign: 'left',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ color: '#d6336c', fontWeight: 700, letterSpacing: '0.04em', margin: 0, fontSize: '0.9rem' }}>
            🌸 Bloom Delivery Kigali
          </p>
          <h1 style={{ fontSize: '2.75rem', margin: '0.5rem 0', fontWeight: 800, background: 'linear-gradient(135deg, #f472b6, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Online Flower Shopping
          </h1>
          <p style={{ maxWidth: 640, color: '#3a3a3a', margin: '0.5rem 0', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Fresh bouquets, thoughtful notes, and scheduled delivery across Kigali. Order beautiful flowers for any occasion.
          </p>
        </div>
        {cartItemCount > 0 && (
          <div
            style={{
              background: 'linear-gradient(135deg, #f472b6, #f59e0b)',
              color: '#fff',
              borderRadius: '50%',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.1rem',
              fontWeight: 700,
              boxShadow: '0 4px 12px rgba(244, 114, 182, 0.4)',
            }}
          >
            {cartItemCount}
          </div>
        )}
      </div>
    </header>
  );
}



