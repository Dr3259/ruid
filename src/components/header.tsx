
import Link from 'next/link';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu } from 'lucide-react';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-muted-foreground hover:text-foreground transition-colors font-medium">
    {children}
  </Link>
);

export function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-50 w-full border-b border-border/50">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-3xl font-bold text-foreground tracking-tight">
          Rui:d
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm">
          <NavLink href="/">博客</NavLink>
          <NavLink href="/about">关于</NavLink>
          <NavLink href="/contact">联系</NavLink>
          <NavLink href="/assistant">AI 助手</NavLink>
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="p-6">
                <Link href="/" className="text-2xl font-bold text-foreground mb-8 block">
                  Rui:d
                </Link>
                <nav className="flex flex-col space-y-6 text-lg">
                  <NavLink href="/">博客</NavLink>
                  <NavLink href="/about">关于</NavLink>
                  <NavLink href="/contact">联系</NavLink>
                  <NavLink href="/assistant">AI 助手</NavLink>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
