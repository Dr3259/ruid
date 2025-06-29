import Image from 'next/image';
import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      <div className="container mx-auto px-4 md:px-6 py-20 lg:py-28">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <Image
              src="https://placehold.co/800x1000.png"
              alt="Portrait of the author"
              width={800}
              height={1000}
              className="rounded-lg shadow-xl aspect-[4/5] object-cover"
              data-ai-hint="elegant portrait"
            />
          </div>
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">About Éclat</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Éclat is a celebration of refined taste and the art of living beautifully. It's a personal space where I share my passions, from the timeless elegance of classic literature to the fleeting beauty of a sunset.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This blog is a curated collection of thoughts, inspirations, and discoveries. My hope is that you'll find a quiet moment of reflection and a spark of joy within these pages. Thank you for joining me on this journey.
            </p>
            <div className="flex space-x-4 pt-4">
              <Button variant="outline" size="icon" asChild>
                <Link href="#" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <Link href="#" aria-label="Twitter">
                  <Twitter className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <Link href="#" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
