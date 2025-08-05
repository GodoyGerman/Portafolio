import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlayCircle, Lock } from 'lucide-react';

const projects = [
  {
    title: 'Plataforma E-learning',
    description: 'Una plataforma web completa para cursos en línea, con gestión de usuarios, contenido interactivo, y sistema de progreso.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Stripe', 'PostgreSQL'],
    role: 'Desarrollador Full-Stack',
    imageUrl: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageHint: 'e-learning platform',
    demoUrl: '#',
  },
  {
    title: 'Sistema de Gestión de Inventario',
    description: 'Aplicación para la gestión de inventario en tiempo real, optimizando procesos de entrada, salida y seguimiento de productos.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
    role: 'Desarrollador Backend',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1678565879444-f87c8bd9f241?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c29mdHdhcmV8ZW58MHx8MHx8fDA%3D',
    imageHint: 'inventory management',
    demoUrl: null,
  },
  {
    title: 'App de Red Social para Viajeros',
    description: 'Una red social móvil para que los viajeros compartan sus experiencias, fotos y consejos sobre destinos turísticos.',
    technologies: ['React Native', 'Firebase', 'Google Maps API'],
    role: 'Desarrollador Móvil',
    imageUrl: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHNvZnR3YXJlfGVufDB8fDB8fHww',
    imageHint: 'social network travel',
    demoUrl: '#',
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24">
      <h2 className="text-3xl font-headline font-bold text-center mb-12">Proyectos Destacados</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <Card key={index} className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48 w-full">
              <Image
                src={project.imageUrl}
                alt={`Captura de pantalla de ${project.title}`}
                fill
                className="object-cover"
                data-ai-hint={project.imageHint}
              />
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline">{project.title}</CardTitle>
                <CardDescription className="text-primary font-semibold">{project.role}</CardDescription>
              </CardHeader>
              <CardContent className="p-0 flex-grow">
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => <Badge key={tech} variant="outline">{tech}</Badge>)}
                </div>
              </CardContent>
              <CardFooter className="p-0 pt-6">
                {project.demoUrl ? (
                  <Button asChild className="w-full">
                    <Link href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      <PlayCircle className="mr-2 h-4 w-4" /> Ver Demo
                    </Link>
                  </Button>
                ) : (
                  <Button disabled variant="secondary" className="w-full">
                    <Lock className="mr-2 h-4 w-4" /> Sistema Privado
                  </Button>
                )}
              </CardFooter>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
