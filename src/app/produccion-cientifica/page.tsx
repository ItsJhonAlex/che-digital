import { researchPapers } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BookOpenText, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Producción Científica | Che Digital',
};

export default function ScientificProductionPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-12 text-center">
        <BookOpenText className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-tight md:text-5xl">
          Producción Científica
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Explore los trabajos de investigación científica desarrollados por estudiantes y profesores vinculados a la Cátedra.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {researchPapers.map((paper) => (
          <Card key={paper.id} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <Badge variant="secondary" className="w-fit mb-2">{paper.category}</Badge>
              <CardTitle className="font-headline text-xl">{paper.title}</CardTitle>
              <CardDescription>{paper.authors.join(', ')}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground text-sm">{paper.abstract}</p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href={paper.link}>
                  Leer más <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
}
