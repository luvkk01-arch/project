const Testimonials = () => (
  /* Section com fundo escuro grafite — TH usa background image com overlay 30% */
  <section
    id="depoimentos"
    className="section-reviews"
    style={{
      background: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/pexels-vidalbalielojrfotografia-11295838.jpg') center/cover no-repeat",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      overflow: "hidden",
    }}
  >
    {/* Heading centrado — TH: "DON'T TAKE OUR WORD FOR IT" */}
    <div className="section-reviews__heading" style={{ textAlign: "center" }}>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "16px",
        fontWeight: 400,
        color: "var(--color-accent)",
        letterSpacing: "1px",
        textTransform: "uppercase",
        marginBottom: "12px",
      }}>
        Depoimentos
      </p>
      <h2 className="h2 anim-slide-in-up" style={{
        fontFamily: "'Belanosima', sans-serif",
        fontSize: "clamp(36px, 6vw, 72px)",
        fontWeight: 700,
        color: "#FBFBFB",
        textTransform: "uppercase",
        letterSpacing: "-1px",
        lineHeight: 1,
      }}>
        O que nossos clientes dizem
      </h2>
    </div>

    {/* Review cards — TH: branco, radius 19px, padding 25px, 3 colunas */}
    <div className="reviews-grid" style={{ justifyContent: "center" }}>
      {reviews.map((r, i) => (
        <div
          key={r.name}
          className={`review-card anim-fade-in-delay-${(i + 1) * 100}`}
          style={{
            background: "#FFFFFF",
            borderRadius: "19px",
            padding: "25px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            flex: "1 1 30%",
            boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
          }}
        >
          {/* Name + Stars row — TH: "REVIEWER NAME" uppercase + stars */}
          <div className="review-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "16px",
              fontWeight: 700,
              textTransform: "capitalize",
              letterSpacing: "1px",
              color: "#000000",
            }}>
              {r.name}
            </span>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              color: "#E3C060",
            }}>
              {r.stars}
            </span>
          </div>

          {/* Location — Inter Light 300 */}
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "13px",
            fontWeight: 300,
            color: "#696969",
            lineHeight: "1",
          }}>
            {r.location}
          </p>

          {/* Review text — Inter 300 18px */}
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "16px",
            fontWeight: 300,
            lineHeight: "1.6",
            color: "#1B252F",
          }}>
            "{r.text}"
          </p>
        </div>
      ))}
    </div>
  </section>
);

const reviews = [
  {
    name: "Maria S.",
    location: "São Paulo, SP",
    stars: "★★★★★",
    text: "Nunca dormi tão bem! O colchão ortopédico mudou minha vida. Minhas dores nas costas desapareceram em poucas semanas.",
  },
  {
    name: "Carlos F.",
    location: "Campinas, SP",
    stars: "★★★★★",
    text: "Excelente atendimento e entrega super rápida. O colchão é maravilhoso, vale cada centavo investido.",
  },
  {
    name: "Ana Paula R.",
    location: "Santos, SP",
    stars: "★★★★★",
    text: "Já comprei o terceiro colchão aqui. Qualidade incomparável e a garantia me dá total tranquilidade.",
  },
];

export default Testimonials;
