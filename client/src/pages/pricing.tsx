import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PricingTable } from "@/components/sections/PricingTable";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center w-full">
      <Navbar />
      <main className="flex-grow pt-24 flex flex-col items-center w-full">
        <div className="container px-4 mb-12 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Ceník a možnosti financování
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-3xl mx-auto">
            Transparentní podmínky pro každého. Vyberte si velikost bytu, která vám vyhovuje.
          </p>
        </div>
        <PricingTable />
      </main>
      <Footer />
    </div>
  );
}
