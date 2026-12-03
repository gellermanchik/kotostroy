import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { CollectionStudioSection } from "@/components/sections/CollectionStudioSection";
import { CraftAndProofSection } from "@/components/sections/CraftAndProofSection";
import { HonestEconomicsSection } from "@/components/sections/HonestEconomicsSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { ContractSection } from "@/components/sections/ContractSection";
import { FooterContacts } from "@/components/sections/FooterContacts";
import { CartDrawer } from "@/components/modals/CartDrawer";
import { InteractiveModals } from "@/components/modals/InteractiveModals";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <CollectionStudioSection />
        <CraftAndProofSection />
        <HonestEconomicsSection />
        <TrustSection />
        <ContractSection />
      </main>
      <FooterContacts />
      <CartDrawer />
      <InteractiveModals />
    </>
  );
}
