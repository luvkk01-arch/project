'use client';

import { products } from '@/data/products';
import ProductShowcase from '@/components/ui/product-showcase';

const Products = () => (
  <section id="produtos" className="section-products">
    <div className="container">

      {/* Header row */}
      <div className="section-products__header">
        <div>
          <h3 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '18px',
            fontWeight: 400,
            color: 'var(--color-text)',
            letterSpacing: 0,
          }}>
            Nossa Linha
          </h3>
          <h2 className="h2 anim-slide-in-up" style={{ color: 'var(--color-primary)', marginTop: '4px' }}>
            Colchões para todos os estilos
          </h2>
        </div>
        <a
          href="#contato"
          className="btn--outline-dark tilt-btn anim-fade-in-delay-400"
          style={{ textDecoration: 'none', alignSelf: 'flex-end' }}
        >
          <span>VER TODOS</span>
        </a>
      </div>

      {/* Showcase layout */}
      <ProductShowcase products={products} />

    </div>
  </section>
);

export default Products;
