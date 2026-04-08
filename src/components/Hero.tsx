'use client';

import { useState } from 'react';

const videos = [
  "/12188719-uhd_3840_2160_25fps.mp4",
  "/6443851-uhd_2560_1080_25fps.mp4"
];

const Hero = () => {
  const [currentVideo, setCurrentVideo] = useState(0);

  return (
    <section id="inicio" className="hero">

      {/* Video background loop */}
      <div className="hero__bg">
        <video
          key={currentVideo}
          src={videos[currentVideo]}
          autoPlay
          muted
          playsInline
          onEnded={() => setCurrentVideo((prev) => (prev + 1) % videos.length)}
          className="hero__video"
        />
      </div>

      {/* Overlay escuro 50% — igual ao Throttle Haus */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: '#000000',
        opacity: 0.5,
        zIndex: 1
      }} />

      {/* Hero Content — centrado verticalmente */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '860px',
        width: '100%',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        textAlign: 'center',
        padding: '0 5%',
      }}>
        {/* Mega título estilo Throttle Haus — Belanosima 700 60px */}
        <h1 className="h1 anim-slide-in-up" style={{
          fontFamily: "'Belanosima', sans-serif",
          fontSize: 'clamp(36px, 6vw, 72px)',
          fontWeight: 700,
          lineHeight: '1',
          color: '#FBFBFB',
          textAlign: 'center',
          letterSpacing: '-1px',
          textTransform: 'uppercase',
        }}>
          O SONO QUE VOCÊ<br/>MERECE COMEÇA AQUI.
        </h1>

        <p className="body-text anim-fade-in-up-delay-300" style={{
          color: '#F0F0F0',
          marginTop: '10px',
          fontSize: '18px',
          fontFamily: "'Inter', sans-serif",
          fontWeight: 300,
          maxWidth: '560px',
        }}>
          Há mais de 20 anos levando conforto e qualidade de vida para milhares de famílias.
        </p>

        <div className="hero-buttons anim-fade-in-delay-500" style={{ justifyContent: 'center' }}>
          <a href="#produtos" className="btn tilt-btn"><span>Ver Produtos</span></a>
          <a href="#contato" className="btn btn--outline tilt-btn" style={{ textDecoration: 'none' }}><span>Fale Conosco</span></a>
        </div>
      </div>

    </section>
  );
};

export default Hero;
