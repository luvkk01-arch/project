import Layout from "@/components/Layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre a Sonno — Nossa História",
  description: "Conheça a história da Sonno Colchões, há mais de 20 anos transformando o sono de milhares de famílias brasileiras.",
};

export default function AboutPage() {
  return (
    <Layout>
      <div style={{ padding: "140px 24px", maxWidth: "800px", margin: "0 auto", width: "100%" }}>
        <h1 style={{ fontFamily: 'Belanosima, sans-serif', fontSize: '48px', color: 'var(--color-primary)', marginBottom: '40px' }}>Sobre a Sonno</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '18px', lineHeight: '1.8', color: 'var(--color-primary)' }}>
            A Sonno nasceu da crença de que uma noite revigorante é o pilar fundamental para dias melhores e vidas mais prósperas.
          </p>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', lineHeight: '1.8', color: 'var(--color-subtle)' }}>
            Há anos trabalhando com especialistas em sono e engenharia de materiais, nós nos dedicamos a criar muito mais que colchões. Criamos santuários de repouso. Através de tecnologia de ponta e materiais selecionados à exaustão, nossos produtos são feitos não apenas para suportar seu corpo, mas para revitalizá-lo.
          </p>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', lineHeight: '1.8', color: 'var(--color-subtle)' }}>
            Nosso design é inspirado pelas necessidades reais do nosso clima e biotipo, além de ser feito com produção altamente sustentável. O resultado é a combinação perfeita entre alívio de pressão, frescor e design minimalista.
          </p>
        </div>
      </div>
    </Layout>
  );
}
