export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Éclat. All Rights Reserved. Crafted with elegance.
        </p>
      </div>
    </footer>
  );
}
