"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/hooks/use-toast"
import { Linkedin, Mail, Phone } from 'lucide-react';
import Link from 'next/link';

export function ContactSection() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
        title: "Mensaje Enviado",
        description: "Gracias por tu mensaje. Me pondré en contacto contigo pronto.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="scroll-mt-24">
      <h2 className="text-3xl font-headline font-bold text-center mb-12">Contacto</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Envíame un mensaje</CardTitle>
            <CardDescription>
              ¿Tienes alguna pregunta o propuesta? ¡Hablemos!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input id="name" type="text" placeholder="Tu nombre" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input id="email" type="email" placeholder="tu@email.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Mensaje</Label>
                <Textarea id="message" placeholder="Tu mensaje..." required rows={5} />
              </div>
              <Button type="submit" className="w-full">Enviar Mensaje</Button>
            </form>
          </CardContent>
        </Card>
        <div className="space-y-8 flex flex-col items-center text-center lg:items-start lg:text-left lg:pt-8">
          <div>
            <h3 className="text-2xl font-headline font-bold">Otras formas de conectar</h3>
            <p className="text-muted-foreground mt-2">
              También puedes encontrarme en estas plataformas.
            </p>
          </div>
          <div className="flex flex-col gap-4 w-full max-w-xs">
            <Button asChild variant="outline" className="justify-start gap-3 p-6 text-base">
              <Link href="mailto:german.godoyb93@gmail.com" target="_blank">
                <Mail className="text-primary"/>
                Correo Electrónico
              </Link>
            </Button>
            <Button asChild variant="outline" className="justify-start gap-3 p-6 text-base">
              <Link href="https://www.linkedin.com/in/german-h-godoy-barragan-1a909b196/" target="_blank">
                <Linkedin className="text-primary" />
                LinkedIn
              </Link>
            </Button>
            <Button asChild variant="outline" className="justify-start gap-3 p-6 text-base">
              <Link href="https://wa.me/3192266495" target="_blank">
                <Phone className="text-primary" />
                WhatsApp
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
