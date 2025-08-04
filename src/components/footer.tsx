export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Tu Nombre Completo. Todos los derechos reservados.</p>
        <p className="mt-1">
          Diseñado con ❤️ y <a href="https://nextjs.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Next.js</a>.
        </p>
      </div>
    </footer>
  );
}
