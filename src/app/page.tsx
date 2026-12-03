import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { BrandFactsSection } from "@/components/sections/BrandFactsSection";
import { CatalogSection } from "@/components/sections/CatalogSection";
import { ConfiguratorSection } from "@/components/sections/ConfiguratorSection";
import { ScenariosSection } from "@/components/sections/ScenariosSection";
import { RealityCheckSection } from "@/components/sections/RealityCheckSection";
import { MaterialsSection } from "@/components/sections/MaterialsSection";
import { BusinessWorkshopSection } from "@/components/sections/BusinessWorkshopSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TrustSection } from "@/components/sections/TrustSection";
import { SettlementProcess } from "@/components/sections/SettlementProcess";
import { ContractSection } from "@/components/sections/ContractSection";
import { FooterContacts } from "@/components/sections/FooterContacts";
import { CartDrawer } from "@/components/modals/CartDrawer";
import { InteractiveModals } from "@/components/modals/InteractiveModals";
import { FloatingConcierge } from "@/components/ui/FloatingConcierge";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BrandFactsSection />
        <CatalogSection />
        <ConfiguratorSection />
        <ScenariosSection />
        <RealityCheckSection />
        <MaterialsSection />
        <BusinessWorkshopSection />
        <PricingSection />
        <GallerySection />
        <TrustSection />
        <SettlementProcess />
        <ContractSection />
      </main>
      <FooterContacts />
      <CartDrawer />
      <InteractiveModals />
      <FloatingConcierge />
    </>
  );
}
