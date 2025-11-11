import Image from 'next/image';
import { timelineEvents } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollText, Star } from 'lucide-react';

export const metadata = {
  title: 'Biografía | Che Digital',
};

export default function BiographyPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-16 text-center">
        <ScrollText className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-tight md:text-5xl">
          Biografía del Che
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Un recorrido cronológico y documentado por la vida de Ernesto Guevara de la Serna.
        </p>
      </header>

      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border/70" aria-hidden="true"></div>

        <div className="relative flex flex-col gap-12">
          {timelineEvents.map((event, index) => (
            <div key={event.id} className="relative flex items-center justify-center">
              <div className={`flex w-full items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <Card className="hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                      <p className="text-sm font-semibold text-accent">{event.date}</p>
                      <CardTitle className="font-headline text-xl">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Image
                        src={event.imageUrl}
                        alt={event.title}
                        data-ai-hint={event.imageHint}
                        width={300}
                        height={200}
                        className="w-full h-auto rounded-md mb-4 object-cover"
                      />
                      <CardDescription>{event.description}</CardDescription>
                    </CardContent>
                  </Card>
                </div>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                 <Star className="w-4 h-4 text-primary-foreground" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
