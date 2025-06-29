'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { suggestLayout } from '@/ai/flows/suggest-layout';
import { Sparkles, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function AssistantPage() {
  const [content, setContent] = useState('');
  const [theme, setTheme] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !theme.trim()) {
      toast({
        variant: 'destructive',
        title: '字段缺失',
        description: '请同时提供内容和主题。',
      });
      return;
    }
    setIsLoading(true);
    setSuggestions([]);

    try {
      const result = await suggestLayout({ content, theme });
      if (result.layoutSuggestions && result.layoutSuggestions.length > 0) {
        setSuggestions(result.layoutSuggestions);
      } else {
        toast({
          title: '未找到建议',
          description: 'AI 无法生成建议。请尝试调整您的输入。',
        });
      }
    } catch (err) {
      toast({
        variant: 'destructive',
        title: '发生错误',
        description: '无法生成建议。请稍后再试。',
      });
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="container mx-auto max-w-4xl px-4 md:px-6 py-20 lg:py-28">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center bg-secondary p-4 rounded-full mb-6">
            <Sparkles className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">AI 布局助手</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            还在为如何展示您的文章而烦恼吗？让我们的 AI 为您推荐美观且引人入胜的布局。
          </p>
        </div>
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>生成布局想法</CardTitle>
            <CardDescription>输入您的博客文章内容和主题即可开始。</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid w-full gap-1.5">
                <Label htmlFor="content">博客文章内容</Label>
                <Textarea
                  id="content"
                  placeholder="在此处粘贴您的完整博客文章内容..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={10}
                  required
                />
              </div>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="theme">主题</Label>
                <Input
                  id="theme"
                  placeholder="例如：极简时尚，复古浪漫，大胆现代"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? (
                  <>
                    <span className="animate-spin mr-2">...</span>
                    生成中...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-5 w-5" />
                    推荐布局
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <div className="mt-12">
          {isLoading && (
            <div className="space-y-4">
              <h2 className="text-3xl font-bold mb-6 text-center">思考中...</h2>
              <Skeleton className="h-28 w-full rounded-lg" />
              <Skeleton className="h-28 w-full rounded-lg" />
              <Skeleton className="h-28 w-full rounded-lg" />
            </div>
          )}

          {suggestions.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold mb-6 text-center">您的布局建议</h2>
              <div className="space-y-6">
                {suggestions.map((suggestion, index) => (
                  <Card key={index} className="bg-secondary/50 border-border/50">
                    <CardContent className="p-6">
                      <p className="text-foreground/90 leading-relaxed">{suggestion}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
