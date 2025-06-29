
import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="dark border-t border-border/50 bg-background">
      <div className="container mx-auto py-12 px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <Link href="/" className="text-2xl font-bold text-foreground tracking-tight">
              Éclat
            </Link>
            <p className="text-muted-foreground mt-2 text-sm">一个关于技术、生活和创意的个人空间。</p>
          </div>
          <nav className="flex gap-6 items-center">
             <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground">关于</Link>
             <Link href="/contact" className="text-sm font-medium text-muted-foreground hover:text-foreground">联系</Link>
             <Link href="/assistant" className="text-sm font-medium text-muted-foreground hover:text-foreground">AI 助手</Link>
          </nav>
          <div className="flex space-x-4">
              <Link href="#" aria-label="GitHub" className="text-muted-foreground hover:text-foreground">
                <Github className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-foreground">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
        </div>
        <div className="mt-12 border-t border-border/50 pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Éclat. 版权所有。
          </p>
        </div>
      </div>
    </footer>
  );
}
