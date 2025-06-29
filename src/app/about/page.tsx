import Image from 'next/image';
import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      <div className="container mx-auto px-4 md:px-6 py-20 lg:py-28">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <Image
              src="https://placehold.co/800x1000.png"
              alt="作者肖像"
              width={800}
              height={1000}
              className="rounded-lg shadow-xl aspect-[4/5] object-cover"
              data-ai-hint="elegant portrait"
            />
          </div>
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">关于 Rui:d</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Rui:d 是一个分享我对精致品味和美好生活艺术热情的地方。这是一个我分享热情的个人空间，从经典文学的永恒优雅到日落的短暂之美。
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              这个博客是思想、灵感和发现的精选集。我希望您能在这些页面中找到片刻的宁静反思和一丝喜悦。感谢您加入我的旅程。
            </p>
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
    </div>
  );
}
