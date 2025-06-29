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
        title: 'Missing fields',
        description: 'Please provide both content and a theme.',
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
          title: 'No suggestions found',
          description: 'The AI could not generate suggestions. Please try adjusting your input.',
        });
      }
    } catch (err) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Could not generate suggestions. Please try again later.',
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
          <h1 className="text-5xl lg:text-6xl font-headline font-bold">AI Layout Assistant</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Stuck on how to present your post? Let our AI suggest beautiful, engaging layouts for you.
          </p>
        </div>
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Generate Layout Ideas</CardTitle>
            <CardDescription>Enter your blog post content and a theme to get started.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid w-full gap-1.5">
                <Label htmlFor="content">Blog Post Content</Label>
                <Textarea
                  id="content"
                  placeholder="Paste your full blog post content here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={10}
                  required
                />
              </div>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="theme">Theme</Label>
                <Input
                  id="theme"
                  placeholder="e.g., Minimalist & Chic, Vintage & Romantic, Bold & Modern"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? (
                  <>
                    <span className="animate-spin mr-2">...</span>
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-5 w-5" />
                    Suggest Layouts
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <div className="mt-12">
          {isLoading && (
            <div className="space-y-4">
              <h2 className="text-3xl font-headline font-bold mb-6 text-center">Thinking...</h2>
              <Skeleton className="h-28 w-full rounded-lg" />
              <Skeleton className="h-28 w-full rounded-lg" />
              <Skeleton className="h-28 w-full rounded-lg" />
            </div>
          )}

          {suggestions.length > 0 && (
            <div>
              <h2 className="text-3xl font-headline font-bold mb-6 text-center">Your Layout Suggestions</h2>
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
