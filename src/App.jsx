import { useRef } from "react";
import NavBar from "./components/NavBar.jsx";
import TickerBar from "./components/TickerBar.jsx";
import PageHeader from "./components/PageHeader.jsx";
import Hero from "./components/Hero.jsx";
import AuditCard from "./components/AuditCard.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import StickyCta from "./components/StickyCta.jsx";

const SUPPORT_NUMBER = "+18002752273";

export default function App() {
  const ctaRef = useRef(null);
  const handleContact = () => {
    window.location.href = `tel:${SUPPORT_NUMBER}`;
  };

  return (
    <div className="as-page">
      <NavBar />
      <TickerBar />
      <PageHeader />
      <main className="as-main">
        <Hero />
        <AuditCard ctaRef={ctaRef} onContact={handleContact} />
      </main>
      <SiteFooter />
      <StickyCta triggerRef={ctaRef} onContact={handleContact} />
    </div>
  );
}