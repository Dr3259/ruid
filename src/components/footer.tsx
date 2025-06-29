import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="dark border-t border-border/50 bg-background">
      <div className="container mx-auto py-12 px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-full lg:col-span-1">
            <Link href="/" className="text-2xl font-bold text-foreground tracking-tight">
              Éclat
            </Link>
            <p className="text-muted-foreground mt-2 text-sm">AI 驱动创造力。</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">博客</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">最新文章</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">主题</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">归档</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">公司</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">关于我们</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">招贤纳士</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">联系方式</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">资源</h4>
            <ul className="space-y-2">
              <li><Link href="/assistant" className="text-sm text-muted-foreground hover:text-foreground">AI 助手</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">API 文档</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">隐私政策</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">关注我们</h4>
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
