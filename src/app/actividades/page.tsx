import { academicActivities } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export const metadata = {
  title: 'Actividades | Che Digital',
};

export default function ActivitiesPage() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-12 text-center">
        <Calendar className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-tight md:text-5xl">
          Actividades de la Cátedra
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Calendario y registro de eventos, seminarios y conferencias organizadas por la Cátedra.
        </p>
      </header>

      <div className="space-y-8">
        {academicActivities.map((activity) => (
          <Card key={activity.id} className="hover:shadow-lg transition-shadow duration-300 w-full max-w-3xl mx-auto">
            <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <Badge variant="default" className="mb-2 bg-accent text-accent-foreground">{activity.type}</Badge>
                <CardTitle className="font-headline text-xl">{activity.title}</CardTitle>
              </div>
              <p className="text-sm font-medium text-muted-foreground whitespace-nowrap bg-secondary text-secondary-foreground px-3 py-1 rounded-md">
                {format(new Date(activity.date), "d 'de' MMMM, yyyy", { locale: es })}
              </p>
            </CardHeader>
            <CardContent>
              <CardDescription>{activity.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
