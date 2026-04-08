import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--bg-page)",
      gap: "24px",
      textAlign: "center",
      padding: "40px 24px",
    }}>
      <h1 style={{
        fontFamily: "'Belanosima', sans-serif",
        fontSize: "clamp(80px, 15vw, 160px)",
        fontWeight: 700,
        color: "var(--color-primary)",
        lineHeight: 1,
        letterSpacing: "-0.04em",
      }}>
        404
      </h1>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "20px",
        fontWeight: 300,
        color: "var(--color-subtle)",
        maxWidth: "400px",
      }}>
        Página não encontrada. Volte para a home e continue explorando.
      </p>
      <Link
        href="/"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "14px",
          fontWeight: 600,
          color: "var(--color-white)",
          background: "var(--color-primary)",
          padding: "14px 32px",
          borderRadius: "50px",
          textDecoration: "none",
          letterSpacing: "0.05em",
          textTransform: "uppercase",
        }}
      >
        Ir para o Início
      </Link>
    </div>
  );
}
