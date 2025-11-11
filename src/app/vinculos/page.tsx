import Link from 'next/link';
import { academicLinks } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Link as LinkIcon, ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Vínculos Académicos | Che Digital',
};

export default function AcademicLinksPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-12 text-center">
        <LinkIcon className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-tight md:text-5xl">
          Vínculos Académicos
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Directorio de recursos y conexiones con otras instituciones, centros de estudio y proyectos de investigación.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {academicLinks.map((linkItem) => (
          <Card key={linkItem.id} className="hover:shadow-lg transition-shadow duration-300">
            <Link href={linkItem.url} target="_blank" rel="noopener noreferrer" className="block h-full">
              <CardContent className="p-6 h-full flex flex-col justify-between">
                <div>
                  <CardHeader className="p-0 mb-2">
                    <CardTitle className="font-headline text-lg flex items-center justify-between">
                      {linkItem.name}
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
                    </CardTitle>
                  </CardHeader>
                  <CardDescription>{linkItem.description}</CardDescription>
                </div>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>
    </main>
  );
}
