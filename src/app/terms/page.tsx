import Layout from "@/components/Layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos de Serviço — Sonno",
};

export default function TermsPage() {
  return (
    <Layout>
      <div style={{ padding: "140px 24px", maxWidth: "800px", margin: "0 auto", width: "100%", fontFamily: 'Inter, sans-serif', color: 'var(--color-primary)' }}>
        <h1 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '48px', marginBottom: '40px' }}>Termos de Serviço</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: '1.8', color: 'var(--color-subtle)' }}>
          <p>Ao acessar ao site Sonno, você concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis.</p>
          
          <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '24px', color: 'var(--color-primary)', marginTop: '20px' }}>1. Uso de Licença</h3>
          <p>É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site Sonno, apenas para visualização transitória pessoal e não comercial.</p>
          
          <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '24px', color: 'var(--color-primary)', marginTop: '20px' }}>2. Isenção de Responsabilidade</h3>
          <p>Os materiais no site da Sonno são fornecidos &apos;como estão&apos;. A Sonno não oferece garantias, expressas ou implícitas, e, por este meio, isenta e nega todas as outras garantias.</p>
          
          <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '24px', color: 'var(--color-primary)', marginTop: '20px' }}>3. Limitações</h3>
          <p>Em nenhum caso a Sonno ou seus fornecedores serão responsáveis por quaisquer danos (incluindo, sem limitação, danos por perda de dados ou lucro ou devido a interrupção dos negócios) decorrentes do uso ou da incapacidade de usar os materiais em nosso site.</p>
        </div>
      </div>
    </Layout>
  );
}
