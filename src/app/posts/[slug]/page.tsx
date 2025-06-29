import { getPostBySlug, getPosts } from '@/lib/posts';
import { notFound } from 'next/navigation';
import { CalendarDays, Clock, Folder } from 'lucide-react';
import Link from 'next/link';

export async function generateStaticParams() {
  const posts = getPosts();
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const post = getPostBySlug(params.slug);
    if (!post) {
      return {
        title: '未找到文章',
      }
    }
    return {
      title: `${post.title} | Rui:D`,
      description: post.excerpt,
    }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }
  
  const readingTime = Math.ceil(post.content.split(' ').length / 200);

  return (
    <article className="py-12">
      <div className="container mx-auto max-w-4xl bg-content-background rounded-lg shadow-sm py-16 px-8 md:px-12">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">{post.title}</h1>
          <div className="flex items-center flex-wrap gap-x-6 gap-y-2 text-muted-foreground text-sm">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>{new Date(post.date).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{readingTime} 分钟阅读</span>
            </div>
            <div className="flex items-center gap-2">
                <Folder className="h-4 w-4" />
                <Link href={`/category/${encodeURIComponent(post.category)}`} className="hover:text-primary transition-colors">
                    {post.category}
                </Link>
            </div>
          </div>
        </header>
        
        <div 
          className="post-content text-lg" 
          dangerouslySetInnerHTML={{ __html: post.content.split('\n').map(p => `<p>${p}</p>`).join('') }}
        />
      </div>
    </article>
  );
}