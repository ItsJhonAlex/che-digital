'use client';

import Image from 'next/image';
import { useState } from 'react';
import { timelineEvents } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollText, Star } from 'lucide-react';
import type { TimelineEvent } from '@/lib/types';

export default function BiographyPage() {
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEventClick = (event: TimelineEvent) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedEvent(null), 300);
  };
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
                  <Card 
                    className="hover:shadow-xl transition-shadow duration-300 cursor-pointer hover:scale-[1.02] transition-transform"
                    onClick={() => handleEventClick(event)}
                  >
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
                      <p className="text-xs text-muted-foreground mt-2 italic">
                        Haz clic para saber más
                      </p>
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

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
          {selectedEvent && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-headline mb-2">
                  {selectedEvent.title}
                </DialogTitle>
                <DialogDescription className="text-lg text-accent font-semibold">
                  {selectedEvent.date}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="relative w-full rounded-lg overflow-hidden bg-muted/20">
                  <Image
                    src={selectedEvent.imageUrl}
                    alt={selectedEvent.title}
                    data-ai-hint={selectedEvent.imageHint}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-contain"
                    priority
                  />
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {selectedEvent.detailedContent || selectedEvent.description}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
