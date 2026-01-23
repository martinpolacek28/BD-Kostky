import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Jméno musí mít alespoň 2 znaky.",
  }),
  email: z.string().email({
    message: "Zadejte platný email.",
  }),
  phone: z.string().min(9, {
    message: "Zadejte platné telefonní číslo.",
  }),
  message: z.string().optional(),
});

export function ContactForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Zpráva odeslána",
      description: "Děkujeme za váš zájem. Brzy se vám ozveme.",
    });
    form.reset();
  }

  return (
    <section className="py-24 relative overflow-hidden flex justify-center w-full">
      <div className="container px-4 max-w-xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Kontaktujte nás
          </h2>
          <p className="text-muted-foreground">
            Máte dotaz nebo zájem o rezervaci? Napište nám.
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Jméno a příjmení</FormLabel>
                    <FormControl>
                      <Input placeholder="Jan Novák" {...field} className="bg-background border-input text-white" />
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
                    <FormLabel className="text-white">Email</FormLabel>
                    <FormControl>
                      <Input placeholder="jan.novak@email.cz" {...field} className="bg-background border-input text-white" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Telefon</FormLabel>
                    <FormControl>
                      <Input placeholder="+420 777 123 456" {...field} className="bg-background border-input text-white" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Zpráva (nepovinné)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Mám zájem o byt 3+kk..." 
                        className="min-h-[120px] bg-background border-input text-white resize-none" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-lg">
                Odeslat nezávaznou poptávku
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
