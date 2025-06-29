import Link from 'next/link';
import Image from 'next/image';
import { getPosts } from '@/lib/posts';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const allPosts = getPosts();

  return (
    <div className="animate-fade-in">
      <section className="text-center py-20 lg:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight text-foreground">Éclat</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">A sanctuary for words, thoughts, and curated elegance. Discover stories that inspire and delight.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allPosts.map((post) => (
            <Link href={`/posts/${post.slug}`} key={post.slug} className="group block">
              <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 border-border/70 rounded-lg">
                <CardHeader className="p-0 border-b">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={600}
                    height={400}
                    className="w-full h-56 object-cover"
                    data-ai-hint={post.imageHint}
                  />
                </CardHeader>
                <CardContent className="p-6 bg-card">
                  <p className="text-sm text-muted-foreground mb-2">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <h2 className="text-2xl font-headline font-semibold mb-3 leading-tight text-foreground">{post.title}</h2>
                  <p className="text-muted-foreground mb-4 line-clamp-3 font-body">{post.excerpt}</p>
                  <div className="flex items-center text-sm font-semibold text-foreground/80 group-hover:text-foreground">
                     Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
