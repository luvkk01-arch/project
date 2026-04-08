const CtaBanner = () => (
  <>
    {/* Bloco 1: Pronto para transformar suas noites? */}
    <section
      className="section-image-bg cta-banner-custom"
      style={{
        backgroundImage: "url('/pexels-vidalbalielojrfotografia-11295837.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      <div className="cta-banner-overlay" />

      <div className="section-image-bg__content" style={{ zIndex: 2, maxWidth: "600px" }}>
        <h2 style={{
          fontFamily: "'Belanosima', sans-serif",
          fontSize: "clamp(36px, 6vw, 72px)",
          fontWeight: 700,
          lineHeight: 1,
          color: "#F0F0F0",
          textTransform: "uppercase",
          letterSpacing: "-1px",
        }}>
          Pronto para transformar suas noites?
        </h2>

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "18px",
          fontWeight: 300,
          color: "#F0F0F0",
          lineHeight: 1.6,
        }}>
          Visite nossa loja ou entre em contato. Nossos especialistas em sono vão ajudar você a encontrar o colchão ideal.
        </p>

        <div className="hero-buttons" style={{ marginTop: "10px" }}>
          <a href="#contato" className="btn tilt-btn" style={{ textDecoration: "none" }}>
            <span>AGENDAR VISITA</span>
          </a>
          <a href="#contato" className="btn btn--outline tilt-btn" style={{ textDecoration: "none" }}>
            <span>WHATSAPP</span>
          </a>
        </div>
      </div>
    </section>
  </>
);

export default CtaBanner;
