
import Link from 'next/link';
import Image from 'next/image';
import { getPosts, type Post } from '@/lib/posts';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CalendarDays } from 'lucide-react';

function PostCard({ post }: { post: Post }) {
  return (
    <Card className="flex flex-col overflow-hidden rounded-lg shadow-lg transition-transform transform hover:-translate-y-2 animate-fade-in">
      <Link href={`/posts/${post.slug}`} className="block">
        <Image
          src={post.image}
          alt={post.title}
          width={600}
          height={400}
          className="w-full h-48 object-cover"
          data-ai-hint={post.imageHint}
        />
      </Link>
      <CardHeader>
        <CardTitle>
          <Link href={`/posts/${post.slug}`} className="hover:text-primary transition-colors">
            {post.title}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">{post.excerpt}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4" />
          <span>{new Date(post.date).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <Link href={`/posts/${post.slug}`} className="flex items-center text-primary font-semibold hover:underline">
          阅读全文 <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}

export default function Home() {
  const posts = getPosts();

  return (
    <div className="animate-fade-in">
      <div className="container mx-auto px-4 md:px-6 py-16 lg:py-24">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
            思想角落
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            欢迎来到我的个人博客。在这里，我分享我的想法、见闻和灵感。
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
