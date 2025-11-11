import { digitalLibraryItems } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Library, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Biblioteca Digital | Che Digital',
};

export default function DigitalLibraryPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-12 text-center">
        <Library className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-tight md:text-5xl">
          Biblioteca Digital
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Acceso a publicaciones, libros y revistas especializadas para enriquecer la comprensión crítica del legado guevarista.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {digitalLibraryItems.map((item) => (
          <Card key={item.id} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
              <CardDescription>{item.author}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
               <Badge variant="outline" className="mb-4">{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</Badge>
              <p className="text-muted-foreground text-sm">{item.description}</p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href={item.link}>
                  Acceder al recurso <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
}
