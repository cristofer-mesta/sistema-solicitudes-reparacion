import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { QuoteProvider } from "@/components/quote/QuoteProvider";
import { QuoteBuilder } from "@/components/quote/QuoteBuilder";
import { FaqSection } from "@/components/sections/FaqSection";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { ServicesCatalog } from "@/components/sections/ServicesCatalog";

export default function HomePage() {
  return (
    <QuoteProvider>
      <div className="flex min-h-dvh flex-col">
        <Header />

        <main id="contenido" className="flex-1">
          <Hero />
          <ServicesCatalog />
          <PackagesSection />
          <QuoteBuilder />
          <HowItWorks />
          <FaqSection />
        </main>

        <Footer />
        <MobileNav />
      </div>
    </QuoteProvider>
  );
}
