import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function SplashPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
      <div className="text-center p-8">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 font-zcool-kuaile">
          Rui:D 的网络日志
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8">
          一个关于技术、生活和创意的个人空间。
        </p>
        <Button asChild size="lg" variant="outline">
          <Link href="/home">
            进入博客
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
