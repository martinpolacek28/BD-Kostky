import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check, Info } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function PricingTable() {
  return (
    <section className="py-24 bg-card/30 relative flex justify-center w-full">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
            Transparentní <span className="text-primary">ceník</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Férová cena od 85 000 Kč/m². Žádné skryté poplatky. 
            Vstupte do družstva s minimálním vkladem a zbytek splácejte formou úhrady členského podílu za byt.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Small Apartment */}
          <Card className="bg-card border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white">1+kk / 2+kk</CardTitle>
              <CardDescription>Ideální pro jednotlivce a páry</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-4xl font-bold text-primary">
                od 2.55 mil. Kč
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" /> 30 - 55 m²
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" /> Balkon nebo terasa
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" /> Sklepní kóje
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Link href="/kontakt" className="w-full">
                <Button className="w-full bg-secondary hover:bg-secondary/80 text-white font-bold">
                  Poptat dostupnost
                </Button>
              </Link>
            </CardFooter>
          </Card>

          {/* Medium Apartment - Highlighted */}
          <Card className="bg-card border-primary relative shadow-[0_0_30px_rgba(34,197,94,0.1)] scale-105 z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Nejoblíbenější
            </div>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white">3+kk</CardTitle>
              <CardDescription>Pro rodiny s dětmi (65m²)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-4xl font-bold text-primary">
                od 5.52 mil. Kč
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" /> od 65 m²
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" /> Balkon nebo terasa
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" /> Sklepní kóje
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Link href="/kontakt" className="w-full">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                  Poptat dostupnost
                </Button>
              </Link>
            </CardFooter>
          </Card>

          {/* Large Apartment */}
          <Card className="bg-card border-red-500/50 relative shadow-[0_0_30px_rgba(239,68,68,0.15)] transition-colors hover:border-red-500">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">
              Časově omezeno
            </div>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white">Speciální nabídka</CardTitle>
              <CardDescription className="text-red-400 font-medium">Aktuálně spuštěno</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-4xl font-bold text-red-500">
                od 45 000 Kč/m²
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-red-500" /> Investice již od 100 000 Kč
                </li>
                <li className="flex items-center gap-2 text-red-400 font-semibold">
                  <Check className="w-4 h-4 text-red-500" /> Omezená nabídka pro prvních 5 zájemců
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Link href="/kontakt" className="w-full">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold border-none">
                  Chci využít nabídku
                </Button>
              </Link>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-20 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-white mb-6">Příklad financování</h3>
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Položka</TableHead>
                  <TableHead className="text-right text-muted-foreground">Hodnota</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="border-border hover:bg-transparent">
                  <TableCell className="font-medium text-white">Cena bytu (3+kk, 65m² při 85 000 Kč/m²)</TableCell>
                  <TableCell className="text-right text-white">5 525 000 Kč</TableCell>
                </TableRow>
                <TableRow className="border-border hover:bg-transparent">
                  <TableCell className="font-medium text-white">Členský vklad (vstup do družstva)</TableCell>
                  <TableCell className="text-right text-primary font-bold">10 000 Kč</TableCell>
                </TableRow>
                <TableRow className="border-border hover:bg-transparent">
                  <TableCell className="font-medium text-white">Úhrada (30% ceny)</TableCell>
                  <TableCell className="text-right text-white">1 657 500 Kč</TableCell>
                </TableRow>
                <TableRow className="border-border hover:bg-transparent">
                  <TableCell className="font-medium text-white">Měsíční splátka (anuita)</TableCell>
                  <TableCell className="text-right text-white">19 884 Kč</TableCell>
                </TableRow>
                <TableRow className="border-border hover:bg-transparent">
                  <TableCell className="font-medium text-white">Doba splácení (1,9% p.a.)</TableCell>
                  <TableCell className="text-right text-white">20 let</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <p className="mt-4 text-sm text-muted-foreground flex items-center gap-2">
            <Info className="w-4 h-4" />
            Ceny jsou orientační a mohou se lišit dle konkrétní bytové jednotky.
          </p>
        </div>
      </div>
    </section>
  );
}
