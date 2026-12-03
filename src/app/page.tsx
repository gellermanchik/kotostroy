import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { ConfiguratorSection } from "@/components/sections/ConfiguratorSection";
import { RealityCheckSection } from "@/components/sections/RealityCheckSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { SettlementProcess } from "@/components/sections/SettlementProcess";
import { ContractSection } from "@/components/sections/ContractSection";
import { FooterContacts } from "@/components/sections/FooterContacts";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--color-plaster)] text-[var(--color-ink)]">
      <Header />
      <main>
        <HeroSection />
        <ConfiguratorSection />
        <RealityCheckSection />
        <PricingSection />
        <TrustSection />
        <SettlementProcess />
        <ContractSection />
      </main>
      <FooterContacts />
    </div>
  );
}
