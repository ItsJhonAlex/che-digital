import Image from 'next/image';
import Link from 'next/link';
import { videoItems } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, PlayCircle } from 'lucide-react';

export const metadata = {
  title: 'Videoteca | Che Digital',
};

export default function VideoLibraryPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-12 text-center">
        <Video className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-tight md:text-5xl">
          Videoteca
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Recursos audiovisuales, documentales y académicos para una inmersión visual en la vida y obra del Che.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {videoItems.map((item) => (
          <Card key={item.id} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
            <Link href={item.videoUrl} target="_blank" rel="noopener noreferrer" className="block">
              <CardContent className="p-0 relative">
                <div className="aspect-video relative">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    data-ai-hint={item.imageHint}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <PlayCircle className="h-16 w-16 text-white" />
                  </div>
                </div>
              </CardContent>
              <div className="p-4">
                <CardTitle className="font-headline text-lg mb-2">{item.title}</CardTitle>
                <CardDescription className="text-sm">{item.description}</CardDescription>
              </div>
            </Link>
          </Card>
        ))}
      </div>
    </main>
  );
}
