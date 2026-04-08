import Layout from "@/components/Layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade — Sonno",
};

export default function PrivacyPage() {
  return (
    <Layout>
      <div style={{ padding: "140px 24px", maxWidth: "800px", margin: "0 auto", width: "100%", fontFamily: 'Inter, sans-serif', color: 'var(--color-primary)' }}>
        <h1 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '48px', marginBottom: '40px' }}>Política de Privacidade</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: '1.8', color: 'var(--color-subtle)' }}>
          <p>A SUA privacidade é importante para nós. É política da Sonno respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site.</p>
          
          <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '24px', color: 'var(--color-primary)', marginTop: '20px' }}>1. Coleta de Informações</h3>
          <p>Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.</p>
          
          <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '24px', color: 'var(--color-primary)', marginTop: '20px' }}>2. Compartilhamento de Dados</h3>
          <p>Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.</p>
          
          <h3 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '24px', color: 'var(--color-primary)', marginTop: '20px' }}>3. Seus Direitos</h3>
          <p>Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados.</p>
        </div>
      </div>
    </Layout>
  );
}
