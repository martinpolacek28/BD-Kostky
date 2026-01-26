import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/sections/ContactForm";
import { Mail, MapPin, Phone, Star } from "lucide-react";
import lifestyleImage from "@assets/generated_images/happy_family_walking_in_a_park_near_apartment_buildings.png";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 flex flex-col items-center w-full">
        <div className="container px-4 flex flex-col items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12 w-full">
            <div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                Jsme tu pro vás
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Rádi vám zodpovíme veškeré dotazy ohledně projektu Bytové družstvo Kostky Liberec. 
                Neváhejte nás kontaktovat.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Star className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Název projektu</h3>
                    <p className="text-muted-foreground">Bytové družstvo KOSTKY Liberec</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Adresa projektu</h3>
                    <p className="text-muted-foreground">Staré Pavlovice, Liberec<br />460 01 Liberec</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Kontaktní adresa</h3>
                    <p className="text-muted-foreground">nám. Soukenné 613/3<br />460 01 Liberec</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                   <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Email</h3>
                    <a href="mailto:info@kostkyliberec.cz" className="text-muted-foreground hover:text-primary transition-colors">info@kostkyliberec.cz</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                   <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Telefon</h3>
                    <p className="text-muted-foreground">+420 704 413 413</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border h-[400px]">
               <img 
                 src={lifestyleImage} 
                 alt="Lifestyle" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
               <div className="absolute bottom-6 left-6 right-6">
                 <p className="text-white font-medium italic">"Tvoříme domov pro vaši budoucnost."</p>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-card/30">
          <ContactForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
