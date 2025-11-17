import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, BookOpenText, BrainCircuit, Calendar } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'che-hero');

  return (
    <main className="flex-1 flex flex-col">
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/60 z-10" />
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="relative z-20 container px-4 md:px-6 flex flex-col items-center">
          <h1 className="text-4xl font-headline md:text-6xl lg:text-7xl tracking-tight text-shadow-lg">
            Cátedra Ernesto Guevara de la Serna
          </h1>
          <p className="mt-4 max-w-[700px] text-lg md:text-xl text-primary-foreground/90 font-light">
            Un espacio digital para la preservación, difusión y estudio del pensamiento y obra del Che Guevara.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
              <Link href="/biografia">
                Explorar Legado
                <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/20 hover:border-primary-foreground/50 transition-all">
              <Link href="/produccion-cientifica">
                Ver Investigaciones
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-20 bg-background/50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <BookOpenText className="w-10 h-10 mb-4 text-primary" />
                <h3 className="text-xl font-headline font-bold mb-2">Producción Científica</h3>
                <p className="text-muted-foreground mb-4">
                  Acceda a trabajos de investigación, artículos y tesis desarrollados en el marco de la cátedra.
                </p>
                <Button asChild variant="link" className="p-0 text-primary">
                  <Link href="/produccion-cientifica">Saber más <ArrowRight className="ml-1 size-4" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <BrainCircuit className="w-10 h-10 mb-4 text-primary" />
                <h3 className="text-xl font-headline font-bold mb-2">Resumidor AI</h3>
                <p className="text-muted-foreground mb-4">
                  Utilice nuestra herramienta de IA para obtener resúmenes concisos de textos y artículos complejos.
                </p>
                <Button asChild variant="link" className="p-0 text-primary">
                  <Link href="/summarizer">Probar ahora <ArrowRight className="ml-1 size-4" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Calendar className="w-10 h-10 mb-4 text-primary" />
                <h3 className="text-xl font-headline font-bold mb-2">Próximas Actividades</h3>
                <p className="text-muted-foreground mb-4">
                  Manténgase informado sobre nuestros seminarios, conferencias y eventos académicos.
                </p>
                <Button asChild variant="link" className="p-0 text-primary">
                  <Link href="/actividades">Ver calendario <ArrowRight className="ml-1 size-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
