import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#141311] focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#F6F3EC]"
      >
        Перейти к содержанию
      </a>
      <Header />
      <main id="main-content">
        <HeroSection />
        <PhilosophySection />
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
