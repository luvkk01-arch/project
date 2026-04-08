import Layout from "@/components/Layout";
import { FiMessageCircle, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato — Fale com a Sonno",
  description: "Entre em contato com a Sonno Colchões via WhatsApp, e-mail ou visite nossa loja.",
};

export default function ContactPage() {
  return (
    <Layout>
      <div style={{ padding: "140px 24px", maxWidth: "900px", margin: "0 auto", width: "100%" }}>
        <h1 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '48px', color: 'var(--color-primary)', marginBottom: '16px', textAlign: 'center' }}>Fale com a Sonno</h1>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '18px', color: 'var(--color-subtle)', marginBottom: '64px', textAlign: 'center' }}>
          Escolha o melhor canal para a sua necessidade. Estamos prontos para te ajudar.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          
          {/* Card WhatsApp */}
          <div style={{ background: 'var(--color-white)', padding: '40px 32px', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.03)', boxShadow: '0 10px 40px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--bg-page)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
              <FiMessageCircle size={24} />
            </div>
            <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '20px', color: 'var(--color-primary)', margin: 0 }}>WhatsApp & Telefone</h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: 'var(--color-subtle)', margin: 0 }}>+55 (11) 99999-9999</p>
          </div>

          {/* Card Email */}
          <div style={{ background: 'var(--color-white)', padding: '40px 32px', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.03)', boxShadow: '0 10px 40px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--bg-page)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
              <FiMail size={24} />
            </div>
            <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '20px', color: 'var(--color-primary)', margin: 0 }}>E-mail</h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: 'var(--color-subtle)', margin: 0 }}>contato@sonno.com.br</p>
          </div>

          {/* Card Horários */}
          <div style={{ background: 'var(--color-white)', padding: '40px 32px', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.03)', boxShadow: '0 10px 40px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--bg-page)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
              <FiClock size={24} />
            </div>
            <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '20px', color: 'var(--color-primary)', margin: 0 }}>Horário de Atendimento</h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: 'var(--color-subtle)', margin: 0 }}>Seg-Sex: 09h às 18h<br/>Sáb: 09h às 13h</p>
          </div>

          {/* Card Endereço */}
          <div style={{ background: 'var(--color-white)', padding: '40px 32px', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.03)', boxShadow: '0 10px 40px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--bg-page)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
              <FiMapPin size={24} />
            </div>
            <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '20px', color: 'var(--color-primary)', margin: 0 }}>Nosso Endereço</h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', color: 'var(--color-subtle)', margin: 0 }}>Av. Paulista, 1000<br/>São Paulo - SP</p>
          </div>

        </div>
      </div>
    </Layout>
  );
}
