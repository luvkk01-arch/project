'use client';

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Register ScrollTrigger safely for React
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. INSTITUTIONAL INLINE STYLES
// -------------------------------------------------------------------------
const STYLES = `
.cinematic-footer-wrapper {
  background-color: #EBE4D5; /* Um bege ligeiramente mais fechado/escuro que o fundo da página para dar contraste */
  color: var(--color-primary, #1B252F);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100vh;
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 40s linear infinite;
}

/* Glass Pill Theming - Adaptação Institucional Light */
.footer-glass-pill {
  background: var(--color-white, #FFFFFF);
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  border: 1px solid rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  color: var(--color-primary, #1B252F);
  text-decoration: none;
}

.footer-glass-pill:hover {
  background: rgba(0, 0, 0, 0.04);
  border-color: rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

/* Primary Pill - Destaque */
.footer-glass-pill.primary-pill {
  background: var(--color-primary, #1B252F);
  color: var(--color-white, #FFFFFF);
  border: none;
}
.footer-glass-pill.primary-pill:hover {
  background: #000000;
  transform: translateY(-2px);
}

/* Base link simples sutil (usado no Home, FAQ etc) */
.footer-link-subtle {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: rgba(27, 37, 47, 0.85); /* Mais escuro para destacar */
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  transition: color 0.3s;
}
.footer-link-subtle:hover {
  color: #000000;
}

/* Giant Background Text Masking */
.footer-giant-bg-text {
  font-family: 'Belanosima', sans-serif;
  font-size: clamp(10vw, 26vw, 400px);
  line-height: 0.75;
  font-weight: 700;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(0, 0, 0, 0.05);
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.08) 0%, transparent 60%);
  -webkit-background-clip: text;
  background-clip: text;
  pointer-events: none;
  user-select: none;
  position: absolute;
  bottom: -5vh;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  z-index: 0;
}

/* ─────────────────────────────────────────────
   Responsive Classes
   ───────────────────────────────────────────── */
.footer-marquee {
  position: absolute;
  top: 48px;
  left: 0;
  width: 100%;
  overflow: hidden;
  border-top: 1px solid rgba(0,0,0,0.05);
  border-bottom: 1px solid rgba(0,0,0,0.05);
  background: rgba(255,255,255,0.4);
  backdrop-filter: blur(8px);
  padding: 16px 0;
  z-index: 10;
  transform: rotate(-2deg) scale(1.1);
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

.footer-main-content {
  position: relative;
  z-index: 10;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
  width: 100%;
  max-width: 800px;
  margin: 80px auto 0 auto;
}

.footer-main-heading {
  font-family: 'Belanosima', sans-serif;
  font-size: clamp(32px, 6vw, 56px);
  font-weight: 700;
  color: var(--color-primary);
  text-align: center;
  margin-bottom: 24px;
  letter-spacing: -0.02em;
}

.footer-main-text {
  text-align: center;
  margin-bottom: 40px;
  max-width: 600px;
}

.footer-links-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  width: 100%;
}

.footer-bottom-bar {
  position: relative;
  z-index: 20;
  width: 100%;
  padding: 0 24px 32px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  font-family: 'Inter', sans-serif;
}

/* Mobile Adjustments */
@media (max-width: 767px) {
  .cinematic-footer-wrapper {
    height: 100dvh; /* dynamic height to avoid safari bar cutoffs */
  }
  .footer-marquee {
    top: 20px;
    padding: 8px 0;
  }
  .footer-main-content {
    margin: 40px auto 0 auto;
    padding: 0 16px;
  }
  .footer-main-heading {
    margin-bottom: 16px;
  }
  .footer-main-text {
    margin-bottom: 24px;
  }
  .footer-links-wrapper {
    gap: 20px;
  }
  .footer-bottom-bar {
    padding: 0 16px 20px 16px;
    flex-direction: column-reverse;
    justify-content: center;
    gap: 16px;
  }
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE
// -------------------------------------------------------------------------
export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & 
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.4,
            y: y * 0.4,
            rotationX: -y * 0.15,
            rotationY: x * 0.15,
            scale: 1.05,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as any);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove as any);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    },[]);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as any).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as any).current = node;
        }}
        className={cn("cursor-pointer", className)}
        style={{ cursor: 'pointer', ...props.style }}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN COMPONENT
// -------------------------------------------------------------------------
const MarqueeItem = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '48px', padding: '0 24px' }}>
    <span>Qualidade Premium</span> <span style={{ opacity: 0.6 }}>✦</span>
    <span>Ortopédico e Confortável</span> <span style={{ opacity: 0.6 }}>✦</span>
    <span>30 Noites de Teste</span> <span style={{ opacity: 0.6 }}>✦</span>
    <span>Garantia Estendida de 10 Anos</span> <span style={{ opacity: 0.6 }}>✦</span>
    <span>Entrega Especializada</span> <span style={{ opacity: 0.6 }}>✦</span>
  </div>
);

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax text
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.8, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      // Staggered reveals
      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 40%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  },[]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      
      {/* Container "Curtain Reveal" */}
      <div
        ref={wrapperRef}
        style={{
          position: "relative",
          height: "100vh",
          width: "100%",
          clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)",
        }}
      >
        <footer className="cinematic-footer-wrapper">
          
          <div ref={giantTextRef} className="footer-giant-bg-text">
            SONNO
          </div>

          {/* Marquee institucional */}
          <div className="footer-marquee">
            <div className="animate-footer-scroll-marquee" style={{
              display: 'flex', width: 'max-content',
              fontSize: '12px', fontWeight: 'bold', letterSpacing: '0.3em',
              textTransform: 'uppercase', color: 'var(--color-primary)',
              fontFamily: "'Inter', sans-serif"
            }}>
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          {/* Main Content */}
          <div className="footer-main-content">
            <h2 ref={headingRef} className="footer-main-heading">
              Sonno.
            </h2>
            
            <div className="footer-main-text">
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "16px",
                fontWeight: 400,
                color: "rgba(27, 37, 47, 0.7)",
                lineHeight: 1.6,
                marginBottom: "16px"
              }}>
                A Sonno é uma loja online especializada em bem-estar e colchões premium.
              </p>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                color: "rgba(27, 37, 47, 0.7)",
                lineHeight: 1.6
              }}>
                Através de tecnologia de ponta, oferecemos conforto inigualável e entrega rápida para qualquer cidade brasileira.
              </p>
            </div>

            <div ref={linksRef} className="footer-links-wrapper">
              
              {/* Navigation Links */}
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', width: '100%' }}>
                <Link href="/faq" className="footer-link-subtle">FAQ</Link>
                <Link href="/" className="footer-link-subtle">HOME</Link>
                <Link href="/about" className="footer-link-subtle">ABOUT US</Link>
                <Link href="/catalog" className="footer-link-subtle">CATALOG</Link>
                <Link href="/contact" className="footer-link-subtle">CONTACT US</Link>
              </div>

              {/* Main Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', width: '100%' }}>
                <MagneticButton as={Link} href="/contact" className="footer-glass-pill" style={{
                  padding: '12px 28px', borderRadius: '50px', fontWeight: 'bold', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px'
                }}>
                  Agendar Visita
                </MagneticButton>
                
                <MagneticButton as={Link} href="/contact" className="footer-glass-pill primary-pill" style={{
                  padding: '12px 28px', borderRadius: '50px', fontWeight: 'bold', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px'
                }}>
                  Fale com a Sonno
                </MagneticButton>
              </div>

            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="footer-bottom-bar">
            
            <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'rgba(27, 37, 47, 0.5)', display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Política de Privacidade</Link>
              <span style={{ opacity: 0.5 }}>|</span>
              <Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Termos de Serviço</Link>
            </div>

            <MagneticButton
              as="button"
              onClick={scrollToTop}
              className="footer-glass-pill primary-pill"
              style={{
                width: '40px', height: '40px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none'
              }}
            >
              <span style={{ fontSize: '16px' }}>↑</span>
            </MagneticButton>

          </div>
        </footer>
      </div>
    </>
  );
}
