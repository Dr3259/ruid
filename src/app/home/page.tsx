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
        
        <div>
          <h2 className="text-2xl font-bold border-b pb-2 mb-8">文章分类</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/category/${encodeURIComponent(category.name)}`}
                className="group flex items-center justify-between rounded-xl border border-black/5 bg-white/20 p-6 shadow-lg backdrop-blur-md transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 hover:border-black/10 hover:bg-white/30"
              >
                <div className="flex items-center">
                  <Folder className="mr-3 h-5 w-5 text-primary" />
                  <span className="text-lg font-semibold text-foreground">{category.name}</span>
                </div>
                <span className="text-muted-foreground font-medium">{category.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
