import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <Products />
      <CtaBanner />
      <Benefits />
      <Testimonials />
    </Layout>
  );
}
