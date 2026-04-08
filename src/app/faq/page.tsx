import Layout from "@/components/Layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ — Dúvidas Frequentes — Sonno",
  description: "Tire suas dúvidas sobre os produtos, garantia, entrega e política de troca da Sonno Colchões.",
};

export default function FaqPage() {
  return (
    <Layout>
      <div style={{ padding: "140px 24px", maxWidth: "800px", margin: "0 auto", width: "100%" }}>
        <h1 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '48px', color: 'var(--color-primary)', marginBottom: '40px' }}>FAQ</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div>
            <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '24px', color: 'var(--color-primary)', marginBottom: '12px' }}>Como funciona as 30 noites de teste?</h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', lineHeight: '1.6', color: 'var(--color-subtle)' }}>
              Você pode testar o colchão no conforto da sua casa. Se não se adaptar dentro dos primeiros 30 dias, recolhemos o produto e devolvemos 100% do valor pago.
            </p>
          </div>
          <div>
            <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '24px', color: 'var(--color-primary)', marginBottom: '12px' }}>Qual é o prazo de entrega?</h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', lineHeight: '1.6', color: 'var(--color-subtle)' }}>
              A Sonno preza pela agilidade. Entregas para capitais ocorrem entre 2 a 5 dias úteis. Para regiões mais afastadas, pode variar de 7 a 14 dias úteis.
            </p>
          </div>
          <div>
            <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '24px', color: 'var(--color-primary)', marginBottom: '12px' }}>Os produtos têm garantia?</h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', lineHeight: '1.6', color: 'var(--color-subtle)' }}>
              Sim! Garantimos a estrutura dos nossos colchões por completos 10 anos contra afundamentos ou desgastes estruturais inesperados.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
