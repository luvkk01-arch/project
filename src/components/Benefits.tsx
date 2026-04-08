'use client';

import { FiTruck, FiShield, FiMoon } from 'react-icons/fi';

const items = [
  {
    id: 'entrega',
    icon: <FiTruck size={28} strokeWidth={1.5} />,
    title: "Entrega Grátis",
    desc: "Para toda a região metropolitana, com agendamento no horário ideal para você.",
  },
  {
    id: 'garantia',
    icon: <FiShield size={28} strokeWidth={1.5} />,
    title: "Garantia de 10 Anos",
    desc: "Todos os nossos colchões possuem garantia estendida estrutural sem custo adicional.",
  },
  {
    id: 'teste',
    icon: <FiMoon size={28} strokeWidth={1.5} />,
    title: "30 Noites de Teste",
    desc: "Não gostou? Devolvemos 100% do seu dinheiro. Sem questionamentos.",
  },
];

const Benefits = () => (
  <section id="diferenciais" style={{ background: "var(--bg-page)", padding: "120px 0" }}>
    <div className="container" style={{ maxWidth: '1200px' }}>
      
      {/* Premium Header */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <span style={{
          display: 'inline-block',
          fontFamily: "'Inter', sans-serif",
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--color-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: '30px',
          padding: '6px 16px',
          marginBottom: '20px'
        }}>
          Por que escolher a Sonno
        </span>
        <h2 style={{
          fontFamily: "'Belanosima', sans-serif",
          fontSize: 'clamp(36px, 5vw, 48px)',
          fontWeight: 700,
          color: 'var(--color-primary)',
          letterSpacing: '-0.02em',
          marginBottom: '24px'
        }}>
          Diferenciais que definem o <br /> padrão de bem-estar.
        </h2>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '18px',
          fontWeight: 300,
          color: 'var(--color-subtle)',
          maxWidth: '540px',
          margin: '0 auto',
          lineHeight: 1.6
        }}>
          Acreditamos que um bom dia começa na noite anterior. Cuidamos de cada detalhe para que seu descanso seja profundo, limpo e revigorante.
        </p>
      </div>

      {/* Grid Features */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '30px',
      }}>
        {items.map((item) => (
          <div
            key={item.id}
            className="benefit-premium-card"
            style={{
              background: 'var(--color-white)',
              borderRadius: '24px',
              padding: '48px 40px',
              border: '1px solid rgba(0,0,0,0.03)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.02)',
              transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              cursor: 'default',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
            onMouseEnter={(e) => {
              const target = e.currentTarget as HTMLDivElement;
              target.style.transform = "translateY(-8px)";
              target.style.boxShadow = "0 20px 40px rgba(0,0,0,0.06)";
            }}
            onMouseLeave={(e) => {
              const target = e.currentTarget as HTMLDivElement;
              target.style.transform = "translateY(0)";
              target.style.boxShadow = "0 10px 40px rgba(0,0,0,0.02)";
            }}
          >
            {/* SVG Icon Box */}
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              background: 'var(--bg-page)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-primary)',
            }}>
              {item.icon}
            </div>
            
            <div>
              <h3 style={{
                fontFamily: "'Belanosima', sans-serif",
                fontSize: '22px',
                fontWeight: 600,
                color: 'var(--color-primary)',
                marginBottom: '12px',
                letterSpacing: '-0.01em'
              }}>
                {item.title}
              </h3>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '15px',
                fontWeight: 400,
                color: 'var(--color-subtle)',
                lineHeight: 1.6,
              }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Benefits;
