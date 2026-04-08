import Layout from "@/components/Layout";
import { products } from "@/data/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catálogo — Sonno Colchões",
  description: "Explore nossa linha completa de colchões premium e encontre o descanso perfeito para você.",
};

export default function CatalogPage() {
  return (
    <Layout>
      <div style={{ padding: "140px 24px", maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <h1 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '56px', color: 'var(--color-primary)', marginBottom: '16px' }}>Nosso Catálogo</h1>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '18px', color: 'var(--color-subtle)' }}>
            Explore nossa linha completa de colchões premium e encontre o descanso perfeito para você.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "40px 30px"
        }}>
          {[...products, ...products].map((product, idx) => (
            <CatalogCard key={`${product.id}-${idx}`} product={product} showBadge={idx < products.length} />
          ))}
        </div>
      </div>
    </Layout>
  );
}

function CatalogCard({ product, showBadge }: { product: typeof products[0], showBadge: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "relative" }}>
      {/* Image Container */}
      <div style={{ width: "100%", aspectRatio: "4/5", borderRadius: "16px", overflow: "hidden", background: "#f0f0f0", position: "relative" }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {showBadge && (
          <div style={{
            position: "absolute", top: "12px", right: "12px", background: "var(--color-primary)", color: "var(--color-white)",
            padding: "4px 12px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px"
          }}>
            {product.badge}
          </div>
        )}
      </div>
      
      {/* Details */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '22px', fontWeight: 600, color: 'var(--color-primary)', margin: 0 }}>
            {product.name}
          </h3>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--color-primary)' }}>
            {product.price}
          </span>
        </div>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', color: 'var(--color-subtle)', margin: 0, lineHeight: 1.5 }}>
          {product.description}
        </p>
      </div>
      
      {/* CTA Button */}
      <a href="/contact" style={{ 
        marginTop: "8px", padding: "14px", borderRadius: "12px", border: "1px solid var(--color-primary)",
        background: "transparent", color: "var(--color-primary)", fontFamily: "Inter, sans-serif",
        fontWeight: 600, cursor: "pointer", textAlign: "center", textDecoration: "none", display: "block",
        transition: "all 0.3s ease"
      }}>
        Ver Detalhes
      </a>
    </div>
  );
}
