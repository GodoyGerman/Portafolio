import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Cpu } from 'lucide-react';

const skills = ['React', 'Next.js', 'Node.js', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'NoSQL', 'Docker', 'GCP', 'Firebase'];
const techStack = ['React', 'Next.js', 'Tailwind CSS', 'Shadcn/UI', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Firebase', 'Vercel'];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24">
      <h2 className="text-3xl font-headline font-bold text-center mb-12">Sobre Mí</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 font-headline">
              <User className="text-primary" />
              Biografía
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Soy un desarrollador de software con experiencia en la creación de aplicaciones web completas. Mi viaje en la programación comenzó con la curiosidad de cómo funcionan las cosas en internet, y rápidamente se convirtió en una pasión por construir productos digitales que sean tanto funcionales como estéticamente agradables. Disfruto resolviendo problemas complejos y aprendiendo continuamente sobre nuevas tecnologías.
            </p>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 font-headline">
                <Cpu className="text-primary" />
                Habilidades y Stack
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-bold mb-3">Habilidades Técnicas</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-3">Stack Tecnológico Preferido</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map(tech => <Badge key={tech}>{tech}</Badge>)}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
