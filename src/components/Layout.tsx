import React from "react";
import Header from "@/components/Header";
import { CinematicFooter } from "@/components/ui/motion-footer";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <main style={{ 
        position: "relative", 
        zIndex: 10, 
        background: "var(--bg-page)", 
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)", 
        borderRadius: "0 0 40px 40px", 
        paddingBottom: "20px",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column"
      }}>
        {children}
      </main>
      <CinematicFooter />
    </>
  );
};

export default Layout;
