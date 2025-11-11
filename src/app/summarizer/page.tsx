'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { summarize } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { BrainCircuit, Loader2, FileText, Wand2 } from 'lucide-react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  textToSummarize: z.string().min(100, {
    message: 'El texto debe tener al menos 100 caracteres.',
  }),
});

export default function SummarizerPage() {
  const [summary, setSummary] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      textToSummarize: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSummary('');
    setError('');

    const result = await summarize(values.textToSummarize);

    if (result.summary) {
      setSummary(result.summary);
    } else {
      setError(result.error || 'Ocurrió un error desconocido.');
    }
    setIsLoading(false);
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-12 text-center">
        <BrainCircuit className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-tight md:text-5xl">
          Herramienta de Resumen con IA
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Pegue un artículo o texto sobre el Che Guevara para obtener un resumen conciso generado por nuestra IA especializada.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-6 w-6" />
              <span className="font-headline">Texto Original</span>
            </CardTitle>
            <CardDescription>
              Pegue aquí el contenido que desea resumir.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex-grow flex flex-col gap-4">
                <FormField
                  control={form.control}
                  name="textToSummarize"
                  render={({ field }) => (
                    <FormItem className="flex-grow flex flex-col">
                      <FormLabel className="sr-only">Texto a resumir</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Escriba o pegue el texto aquí..."
                          className="flex-grow resize-none text-base"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Resumiendo...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generar Resumen
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
               <Wand2 className="h-6 w-6 text-accent" />
              <span className="font-headline">Resumen Generado</span>
            </CardTitle>
            <CardDescription>
              Aquí aparecerá el resumen generado por la IA.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded animate-pulse"></div>
                <div className="h-4 bg-muted rounded animate-pulse w-5/6"></div>
                <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
                 <div className="h-4 bg-muted rounded animate-pulse w-5/6"></div>
                <div className="h-4 bg-muted rounded animate-pulse w-2/4"></div>
              </div>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {summary && !isLoading && (
              <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                <p>{summary}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
