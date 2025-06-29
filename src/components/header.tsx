import Link from 'next/link';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu } from 'lucide-react';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-foreground hover:text-primary transition-colors">
    {children}
  </Link>
);

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/home" className="text-2xl font-bold text-foreground">
          Rui:D
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-base">
          <NavLink href="/home">博客</NavLink>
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
                <Link href="/home" className="text-2xl font-bold text-foreground mb-8 block">
                  Rui:D
                </Link>
                <nav className="flex flex-col space-y-6 text-lg">
                  <NavLink href="/home">博客</NavLink>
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
