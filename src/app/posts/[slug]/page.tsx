import { getPostBySlug, getPosts } from '@/lib/posts';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { CalendarDays, Clock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export async function generateStaticParams() {
  const posts = getPosts();
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const post = getPostBySlug(params.slug);
    if (!post) {
      return {
        title: 'Post Not Found',
      }
    }
    return {
      title: `${post.title} | Éclat`,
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
    <article className="animate-fade-in">
      <div className="container mx-auto px-4 md:px-6 py-16 max-w-4xl">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-foreground mb-6">{post.title}</h1>
          <div className="flex items-center justify-center space-x-6 text-muted-foreground text-sm font-body">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{readingTime} min read</span>
            </div>
          </div>
        </header>

        <Image
          src={post.image}
          alt={post.title}
          width={1200}
          height={600}
          className="w-full h-auto rounded-lg shadow-lg object-cover mb-12 aspect-video"
          data-ai-hint={post.imageHint}
          priority
        />
        
        <div 
          className="prose-styles font-body text-lg leading-relaxed text-foreground/80" 
          dangerouslySetInnerHTML={{ __html: post.content.split('\n').map(p => `<p>${p}</p>`).join('') }}
        />
      </div>
      <style jsx global>{`
        .prose-styles p {
          margin-bottom: 1.5rem;
        }
        .prose-styles p:last-child {
          margin-bottom: 0;
        }
      `}</style>
    </article>
  );
}
