import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";
import logoImage from "@assets/e05c2b0c-e79f-4a8b-ba5c-fabfa25609fe_1767861757888.JPG";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <img src={logoImage} alt="Bytové družstvo Kostky Liberec" className="h-12 w-auto" />
            </div>
            <p className="text-muted-foreground max-w-sm">
              Dostupné družstevní bydlení v Liberci. Moderní architektura,
              kvalitní životní prostor a férové financování bez hypotéky.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-4">Navigace</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/">
                  <a className="text-muted-foreground hover:text-primary transition-colors">Úvod</a>
                </Link>
              </li>
              <li>
                <Link href="/cenik">
                  <a className="text-muted-foreground hover:text-primary transition-colors">Ceník a možnosti</a>
                </Link>
              </li>
              <li>
                <Link href="/kontakt">
                  <a className="text-muted-foreground hover:text-primary transition-colors">Kontakt</a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg text-white mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Staré Pavlovice, Liberec</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:info@bdkostky.cz" className="hover:text-white transition-colors">info@bdkostky.cz</a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <span>+420 123 456 789</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Bytové družstvo Kostky Liberec. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  );
}
