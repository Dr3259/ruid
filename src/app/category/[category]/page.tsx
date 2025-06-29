import Link from 'next/link';
import { getPostsByCategory, getCategories } from '@/lib/posts';
import { notFound } from 'next/navigation';
import { CalendarDays, ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map(category => ({
    category: encodeURIComponent(category.name)
  }));
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const categoryName = decodeURIComponent(params.category);
  const posts = getPostsByCategory(categoryName);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-4xl mx-auto bg-content-background p-8 md:p-12 rounded-lg shadow-sm">
        <header className="mb-12">
            <Link href="/home" className="flex items-center text-primary mb-4 hover:underline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回分类
            </Link>
            <h1 className="text-4xl font-bold">{categoryName}</h1>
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