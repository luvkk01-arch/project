'use client';

import { useState } from 'react';
import { FaTag } from 'react-icons/fa';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  badge: string;
  image: string;
}

interface ProductShowcaseProps {
  products: Product[];
}

/* ─────────────────────────────────────────
   Photo Card
───────────────────────────────────────── */
function PhotoCard({
  product,
  style,
  hoveredId,
  onHover,
}: {
  product: Product;
  style: React.CSSProperties;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
}) {
  const isActive = hoveredId === product.id;
  const isDimmed = hoveredId !== null && !isActive;

  return (
    <div
      style={{
        ...style,
        overflow: 'hidden',
        borderRadius: '14px',
        cursor: 'pointer',
        flexShrink: 0,
        transition: 'opacity 0.4s ease',
        opacity: isDimmed ? 0.5 : 1,
      }}
      onMouseEnter={() => onHover(product.id)}
      onMouseLeave={() => onHover(null)}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'filter 0.5s ease',
          filter: isActive
            ? 'grayscale(0) brightness(1)'
            : 'grayscale(1) brightness(0.77)',
        }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   Product Row
───────────────────────────────────────── */
function ProductRow({
  product,
  hoveredId,
  onHover,
}: {
  product: Product;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
}) {
  const isActive = hoveredId === product.id;
  const isDimmed = hoveredId !== null && !isActive;

  return (
    <div
      className="mobile-override-row"
      style={{
        cursor: 'pointer',
        transition: 'opacity 0.3s ease',
        opacity: isDimmed ? 0.4 : 1,
      }}
      onMouseEnter={() => onHover(product.id)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Mobile only image */}
      <div className="mobile-only-product" style={{ marginBottom: '15px', borderRadius: '14px', overflow: 'hidden' }}>
        <img src={product.image} alt={product.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
      </div>

      {/* Name + badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Animated left bar */}
        <span
          className="mobile-override-bar"
          style={{
            display: 'inline-block',
            height: '12px',
            borderRadius: '5px',
            background: 'var(--color-primary)',
            flexShrink: 0,
            transition: 'width 0.3s ease, opacity 0.3s ease',
            width: isActive ? '20px' : '14px',
            opacity: isActive ? 1 : 0.25,
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '18px',
            fontWeight: 600,
            color: isActive ? 'var(--color-primary)' : 'var(--color-text)',
            lineHeight: 1,
            letterSpacing: '-0.02em',
            transition: 'color 0.3s ease',
          }}
        >
          {product.name}
        </span>

        {/* Badge — slides in on hover */}
        <span
          className="mobile-override-badge"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            background: 'var(--color-primary)',
            color: 'var(--color-secondary)',
            fontSize: '9px',
            fontWeight: 700,
            fontFamily: 'var(--font-body)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            padding: '3px 8px',
            borderRadius: '999px',
            transition: 'opacity 0.2s ease, transform 0.2s ease',
            opacity: isActive ? 1 : 0,
            transform: isActive ? 'translateX(0)' : 'translateX(-8px)',
            pointerEvents: isActive ? 'auto' : 'none',
          }}
        >
          <FaTag size={7} />
          {product.badge}
        </span>
      </div>

      {/* Price + description */}
      <div style={{ marginTop: '6px', paddingLeft: '24px' }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '10px',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'var(--color-subtle)',
            margin: 0,
          }}
        >
          {product.price}
          {' · '}
          {product.description.split('.')[0]}
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Main Component
───────────────────────────────────────── */
export default function ProductShowcase({ products }: ProductShowcaseProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Distribute into 3 staggered columns (same as team-showcase)
  const col1 = products.filter((_, i) => i % 3 === 0);
  const col2 = products.filter((_, i) => i % 3 === 1);
  const col3 = products.filter((_, i) => i % 3 === 2);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '40px',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '32px 0',
        fontFamily: 'var(--font-body)',
        userSelect: 'none',
      }}
      className="product-showcase-inner"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: '56px',
          width: '100%',
        }}
        className="product-showcase-grid"
      >
        {/* ── Left: staggered photo grid ── */}
        <div
          className="desktop-only-grid"
          style={{
            display: 'flex',
            gap: '10px',
            flexShrink: 0,
          }}
        >
          {/* Column 1 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {col1.map((p) => (
              <PhotoCard
                key={p.id}
                product={p}
                style={{ width: '240px', height: '260px' }}
                hoveredId={hoveredId}
                onHover={setHoveredId}
              />
            ))}
          </div>

          {/* Column 2 — offset down */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              marginTop: '64px',
            }}
          >
            {col2.map((p) => (
              <PhotoCard
                key={p.id}
                product={p}
                style={{ width: '260px', height: '280px' }}
                hoveredId={hoveredId}
                onHover={setHoveredId}
              />
            ))}
          </div>

          {/* Column 3 — offset mid */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              marginTop: '30px',
            }}
          >
            {col3.map((p) => (
              <PhotoCard
                key={p.id}
                product={p}
                style={{ width: '250px', height: '270px' }}
                hoveredId={hoveredId}
                onHover={setHoveredId}
              />
            ))}
          </div>
        </div>

        {/* ── Right: product list ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
            paddingTop: '8px',
            flex: 1,
          }}
        >
          {products.map((p) => (
            <ProductRow
              key={p.id}
              product={p}
              hoveredId={hoveredId}
              onHover={setHoveredId}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
