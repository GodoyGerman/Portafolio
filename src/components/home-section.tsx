import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import fotoPerfil from '../assets/Foto.png';



export function HomeSection() {
  return (
    <section id="home" className="text-center scroll-mt-24">
      <div className="relative w-40 h-40 mx-auto mb-6">
        <Image
          src={fotoPerfil}
          alt="Foto de perfil"
          width={160}
          height={160}
          className="rounded-full object-cover border-4 border-card shadow-lg"
          priority
          data-ai-hint="profile picture"
        />
      </div>
      <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
        Germán Godoy
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Ingeniero de Software Full-Stack apasionado por crear soluciones tecnológicas innovadoras y eficientes que impulsan el crecimiento empresarial.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button asChild size="lg">
          <Link href="#projects">Mis Proyectos</Link>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <Link href="#contact">Contáctame</Link>
        </Button>
      </div>
    </section>
  );
}
