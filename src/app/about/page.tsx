import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12">
      <div className="bg-content-background rounded-lg shadow-sm py-20 lg:py-28 px-8 md:px-12">
        <div className="space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold">关于 Rui:D</h1>
          <div className="text-lg text-foreground/80 leading-relaxed space-y-4">
            <p>
              Rui:D 是一个分享我对精致品味和美好生活艺术热情的地方。这是一个我分享热情的个人空间，从经典文学的永恒优雅到日落的短暂之美。
            </p>
            <p>
              这个博客是思想、灵感和发现的精选集。我希望您能在这些页面中找到片刻的宁静反思和一丝喜悦。感谢您加入我的旅程。
            </p>
          </div>
          <div className="flex space-x-4 pt-4">
            <Button variant="outline" size="icon" asChild>
              <Link href="#" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="icon" asChild>
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="icon" asChild>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
