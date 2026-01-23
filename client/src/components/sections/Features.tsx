import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";
import interiorImage from "@assets/generated_images/modern_apartment_interior_living_room_with_sunlight.png";

// Re-writing Features.tsx to properly import the image
import { Briefcase, Star, PieChart, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Briefcase,
    title: "Staňte se členem družstva",
    description: "Jednoduchý vstup do projektu bez nutnosti hypotéky. Stačí složit členský vklad."
  },
  {
    icon: Star,
    title: "Vyberte si financování",
    description: "Flexibilní splácení až na 20 let s výhodným úrokem od 1,9 % p.a."
  },
  {
    icon: PieChart,
    title: "Mějte výdaje pod kontrolou",
    description: "Pevná a férová cena od 85 000 Kč/m². Transparentní podmínky pro všechny."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-background relative overflow-hidden flex justify-center w-full">
      {/* Decorative gradient blob */}
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card/50 backdrop-blur-sm border border-border/50 p-8 rounded-2xl text-center hover:bg-card/80 transition-colors group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-heading font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
              Proč zvolit <span className="text-primary">družstevní bydlení?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Kombinujeme svobodu osobního vlastnictví s dostupností nájemního bydlení.
              Projekt Bytové družstvo Kostky Liberec přináší moderní standard do Liberce.
            </p>
            
            <ul className="space-y-4">
              {[
                "Dostupné bydlení pro každého",
                "Možnost převodu do osobního vlastnictví",
                "Lokalita s kompletní občanskou vybaveností",
                "Kvalitní standard novostavby"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6 }}
             viewport={{ once: true }}
             className="relative group"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl group-hover:bg-primary/30 transition-colors opacity-50 -z-10" />
            <div className="rounded-2xl overflow-hidden border border-border shadow-2xl">
               <img 
                 src={interiorImage} 
                 alt="Modern interior" 
                 className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
               />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
