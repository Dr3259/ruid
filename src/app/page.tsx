import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="animate-fade-in">
      <section className="text-center py-24 md:py-40">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            Éclat
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            一个为创意表达而生的人工智能博客。发现启迪灵感的故事，用智慧与风格书写。
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/assistant">
                试用 AI 助手
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/about">
                了解更多
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
