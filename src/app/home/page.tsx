import Link from 'next/link';
import { getPosts } from '@/lib/posts';
import { CalendarDays } from 'lucide-react';

export default function HomePage() {
  const posts = getPosts();

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-4xl mx-auto bg-content-background p-8 md:p-12 rounded-lg shadow-sm">
        <header className="mb-12">
            <h1 className="text-4xl font-bold">Rui:D 的网络日志</h1>
            <p className="mt-2 text-muted-foreground">一个关于技术、生活和创意的个人空间 〜</p>
        </header>
        
        <div className="space-y-12">
          {posts.map((post) => (
            <article key={post.slug}>
              <header>
                <h2 className="text-2xl font-bold mb-1">
                  <Link href={`/posts/${post.slug}`} className="text-foreground hover:text-primary transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <div className="text-sm text-muted-foreground flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </time>
                </div>
              </header>
              <div className="mt-4">
                <p className="text-muted-foreground">{post.excerpt}</p>
              </div>
              <div className="mt-4">
                <Link href={`/posts/${post.slug}`} className="text-primary font-semibold hover:underline">
                  阅读全文 &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
