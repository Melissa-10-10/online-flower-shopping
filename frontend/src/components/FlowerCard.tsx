import type { CatalogItem } from '../types.ts';

type FlowerCardProps = {
  item: CatalogItem;
  onAddToCart: () => void;
  formatRwf: (value: number) => string;
};

export function FlowerCard({ item, onAddToCart, formatRwf }: FlowerCardProps) {
  return (
    <article
      style={{
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.08)';
      }}
    >
      <div style={{ position: 'relative', paddingBottom: '66%', overflow: 'hidden' }}>
        <img
          src={item.imageUrl}
          alt={item.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 200ms ease',
          }}
          loading="lazy"
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        />
      </div>
      <div style={{ padding: '1rem 1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{item.name}</h3>
        <p style={{ margin: 0, color: '#4b5563', fontSize: '0.95rem', lineHeight: 1.5 }}>
          {item.description}
        </p>
        <p style={{ margin: '0.5rem 0', fontWeight: 700, color: '#111827', fontSize: '1.1rem' }}>
          {formatRwf(item.priceRwf)}
        </p>
        <button
          onClick={onAddToCart}
          style={{
            marginTop: '0.25rem',
            padding: '0.75rem 1rem',
            borderRadius: 10,
            border: 'none',
            background: 'linear-gradient(135deg, #f472b6, #f59e0b)',
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 6px 15px rgba(244, 114, 182, 0.35)',
            transition: 'transform 0.1s ease, box-shadow 0.1s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.02)';
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(244, 114, 182, 0.45)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 6px 15px rgba(244, 114, 182, 0.35)';
          }}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}



