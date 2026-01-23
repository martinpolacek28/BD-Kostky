import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { ContactForm } from "@/components/sections/ContactForm";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Features />
        
        {/* Quick CTA Section */}
        <section className="py-20 bg-primary/5 border-y border-primary/10 flex justify-center w-full">
          <div className="container px-4 text-center flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                Chcete bydlet ve vlastním?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Připojte se k Bytovému družstvu Kostky Liberec ještě dnes a zajistěte si své místo v projektu, který předpokládá dokončení první etapy a nastěhování v roce 2030.
              </p>
            </motion.div>
          </div>
        </section>

        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
