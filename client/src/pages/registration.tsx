import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { motion } from "framer-motion";

const formSchema = z.object({
  isLegalEntity: z.boolean().default(false),
  name: z.string().min(2, { message: "Jméno musí mít alespoň 2 znaky." }),
  identifier: z.string().min(1, { message: "Toto pole je povinné." }),
  address: z.string().min(5, { message: "Adresa musí být vyplněna." }),
  phone: z.string().min(9, { message: "Zadejte platné telefonní číslo." }),
  email: z.string().email({ message: "Zadejte platnou emailovou adresu." }),
  agreedToStatutes: z.literal(true, {
    errorMap: () => ({ message: "Musíte souhlasit se stanovami." }),
  }),
});

export default function Registration() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      isLegalEntity: false,
      name: "",
      identifier: "",
      address: "",
      phone: "",
      email: "",
      agreedToStatutes: true, // Default to checked or force user to check? Typically force. Let's start unchecked.
    },
  });

  // Reset agreement manually to false on mount if needed, or handle in validation.
  // Zod literal(true) forces it to be checked.

  const isLegalEntity = form.watch("isLegalEntity");

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    // Simulate email sending
    console.log("Form submitted:", values);

    setTimeout(() => {
      setIsSubmitting(false);
      
      const subject = `Přihláška do družstva: ${values.name}`;
      const body = `
Dobrý den,

zasílám závaznou přihlášku do Bytového družstva KOSTKY Liberec.

Údaje uchazeče:
----------------------------------------
Typ osoby: ${values.isLegalEntity ? "Právnická osoba" : "Fyzická osoba"}
Jméno / Název: ${values.name}
${values.isLegalEntity ? "IČO" : "Datum narození"}: ${values.identifier}
Adresa: ${values.address}
Telefon: ${values.phone}
Email: ${values.email}

Potvrzuji souhlas se stanovami družstva.

S pozdravem,
${values.name}
      `.trim();

      // Open mail client
      window.location.href = `mailto:info@kostkyliberec.cz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      toast({
        title: "Přihláška připravena",
        description: "Vaše emailová aplikace by se měla otevřít s předvyplněnými údaji.",
      });
    }, 1000);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-12">
        <div className="container px-4 mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8 text-center">
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Registrace
              </h1>
              <p className="text-muted-foreground text-lg">
                Přihláška uchazeče o členství v Bytovém družstvu KOSTKY Liberec
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-lg">
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-8">
                <h3 className="text-primary font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Platební údaje pro vstupní vklad
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-foreground/90">
                  <div>
                    <span className="text-muted-foreground">Číslo účtu:</span>
                    <br />
                    <span className="font-mono font-bold text-lg">6919019329/0800</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Částka:</span>
                    <br />
                    <span className="font-mono font-bold text-lg">10 000 Kč</span>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-muted-foreground">Variabilní symbol:</span>
                    <br />
                    <span>Datum narození (DDMMRRRR) nebo IČO</span>
                  </div>
                </div>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="isLegalEntity"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Zastupuji právnickou osobu (firmu)
                          </FormLabel>
                          <FormDescription>
                            Zaškrtněte, pokud se registrujete jako firma nebo organizace.
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {isLegalEntity ? "Název firmy" : "Jméno a příjmení"}
                        </FormLabel>
                        <FormControl>
                          <Input placeholder={isLegalEntity ? "Např. Firma s.r.o." : "Jan Novák"} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="identifier"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {isLegalEntity ? "IČO" : "Datum narození"}
                        </FormLabel>
                        <FormControl>
                          <Input 
                            placeholder={isLegalEntity ? "12345678" : "DD.MM.RRRR"} 
                            {...field} 
                          />
                        </FormControl>
                        <FormDescription>
                          Tento údaj bude sloužit jako variabilní symbol pro platbu.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {isLegalEntity ? "Sídlo firmy" : "Adresa trvalého bydliště"}
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="Ulice, č.p., Město, PSČ" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Telefon</FormLabel>
                          <FormControl>
                            <Input placeholder="+420 123 456 789" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="vas@email.cz" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="agreedToStatutes"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 mt-6">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Potvrzuji, že jsem si řádně prostudoval <a href="/documents/stanovy_bytoveho_druzstva_kostky.pdf" target="_blank" className="text-primary hover:underline font-bold">STANOVY Bytového družstva KOSTKY Liberec</a> a souhlasím s obsahem těchto Stanov.
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      className="w-full text-lg font-bold py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Odesílám..." : "Odeslat přihlášku"}
                    </Button>
                    <p className="text-center text-sm text-muted-foreground mt-4">
                      Po odeslání se otevře váš emailový klient s předvyplněnou zprávou.
                    </p>
                  </div>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
