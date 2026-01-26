import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/b233f188-cfa4-4c06-9e3e-7bd0ea774e43_1767015964781.JPG";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden w-full">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Bytové družstvo Kostky Visualization"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
      </div>

      <div className="container relative z-10 px-4 pt-20 flex flex-col items-center">
        <div className="max-w-3xl mx-auto text-center space-y-8 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary border border-primary/20 text-sm font-bold mb-6 backdrop-blur-sm">
              Již brzy v prodeji
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6">
              Opravdu dostupné <br />
              <span className="text-primary">bydlení v Liberci</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
              Moderní družstevní byty v atraktivní lokalitě Staré Pavlovice. 
              Bez hypotéky, s úrokem od 1,9 % a cenou od 2 550 000 Kč.
            </p>
            <p className="text-lg md:text-xl text-white font-bold max-w-2xl mx-auto mb-8">
              Rok 2026 začínáme a předpoklad dokončení první etapy a nastěhování v roce 2030.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/kontakt">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 h-auto w-full sm:w-auto shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all">
                ANO, mám zájem
              </Button>
            </Link>
            <Link href="/cenik">
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6 h-auto w-full sm:w-auto backdrop-blur-sm">
                Zjistit více
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
