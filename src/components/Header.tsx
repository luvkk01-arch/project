'use client';

import { useState, useEffect } from "react";
import Link from "next/link";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Após sair da hero, controla visibilidade por direção
      if (currentScrollY > window.innerHeight * 0.8) {
        setIsScrolled(true);
        // Só aparece ao rolar PARA CIMA — comportamento TH exato
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        // Dentro da hero: transparente e sempre visível
        setIsScrolled(false);
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const links = [
    { label: "Início", href: "/" },
    { label: "Catálogo", href: "/catalog" },
    { label: "Nossa História", href: "/about" },
    { label: "Dúvidas", href: "/faq" },
    { label: "Contato", href: "/contact" },
  ];

  // Classes exactas do Throttle Haus
  const headerClass = [
    "header",
    isScrolled ? "header--solid" : "header--transparent",
    !isVisible ? "header--hidden" : "",
  ].filter(Boolean).join(" ");

  return (
    <header className={headerClass}>
      {/* Logo — Throttle Haus coloca logo à esquerda, 10% width */}
      <div className="header__logo">
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{
            fontFamily: "'Belanosima', sans-serif",
            fontWeight: 700,
            fontSize: "22px",
            color: isScrolled ? "var(--color-primary)" : "#FFFFFF",
            letterSpacing: "-0.5px",
          }}>
            Sonno<span style={{ color: "var(--color-accent)" }}>.</span>
          </span>
        </Link>
      </div>

      {/* Nav — Roboto 18px 500, capitalize, letter-spacing -0.45px */}
      <nav className="header__nav nav-desktop-only">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="nav-item"
            style={{
              color: isScrolled ? "var(--color-primary)" : "#FFFFFF",
              fontFamily: "'Roboto', sans-serif",
              fontSize: "18px",
              fontWeight: 500,
              textTransform: "capitalize",
              letterSpacing: "-0.45px",
              lineHeight: "24px",
              textDecoration: "none",
              padding: "4px 10px",
            }}
          >
            {l.label}
          </Link>
        ))}

        {/* Cart Pill — EXATO Throttle Haus: branco, borda preta, scale(1.07) */}
        <Link
          href="/contact"
          className="btn--cart"
          style={{ textDecoration: "none", color: "#000000" }}
        >
          <span style={{ marginRight: "8px", fontSize: "14px", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
            Fale Conosco
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 16a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </Link>
      </nav>
    </header>
  );
};

export default Header;
