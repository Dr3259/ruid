import Link from 'next/link';
import { getCategories } from '@/lib/posts';
import { Folder } from 'lucide-react';

export default function HomePage() {
  const categories = getCategories();

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="max-w-4xl mx-auto bg-content-background p-8 md:p-12 rounded-lg shadow-sm">
        <header className="mb-12">
            <h1 className="text-4xl font-bold">Rui:D 的网络日志</h1>
            <p className="mt-2 text-muted-foreground">一个关于技术、生活和创意的个人空间 〜</p>
        </header>
        
        <div className="space-y-6">
          <h2 className="text-2xl font-bold border-b pb-2">文章分类</h2>
          <ul className="space-y-4 pt-4">
            {categories.map((category) => (
              <li key={category.name}>
                <Link href={`/category/${encodeURIComponent(category.name)}`} className="flex items-center text-lg text-foreground hover:text-primary transition-colors">
                  <Folder className="mr-3 h-5 w-5" />
                  <span>{category.name} ({category.count})</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}