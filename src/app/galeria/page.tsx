'use client'

import Image from 'next/image';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages, albums } from '@/lib/gallery-data';
import type { GalleryImage } from '@/lib/gallery-data';

export default function GalleryPage() {
  const [selectedAlbum, setSelectedAlbum] = useState('todos');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = selectedAlbum === 'todos' 
    ? galleryImages 
    : galleryImages.filter(img => img.album === selectedAlbum);

  const handleImageClick = (image: GalleryImage, index: number) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  };

  const goToNextImage = () => {
    const nextIndex = (currentImageIndex + 1) % filteredImages.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
  };

  const goToPreviousImage = () => {
    const prevIndex = currentImageIndex === 0 ? filteredImages.length - 1 : currentImageIndex - 1;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
  };
  
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-12 text-center">
        <Camera className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-tight md:text-5xl">
          Galería Fotográfica
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Un archivo visual histórico de la vida de Ernesto Guevara y las actividades actuales de la Cátedra.
        </p>
      </header>

      {/* Carrusel Principal */}
      <section className="mb-12">
        <h2 className="text-2xl font-headline font-bold mb-6">Galería Destacada</h2>
        <Carousel className="w-full">
          <CarouselContent>
            {galleryImages.slice(0, 10).map((image) => (
              <CarouselItem key={image.id} className="md:basis-1/2 lg:basis-1/3">
                <Card 
                  className="overflow-hidden cursor-pointer group"
                  onClick={() => handleImageClick(image, galleryImages.indexOf(image))}
                >
                  <CardContent className="p-0">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </section>

      {/* Álbumes */}
      <section className="mb-8">
        <h2 className="text-2xl font-headline font-bold mb-6">Álbumes</h2>
        <div className="flex flex-wrap gap-3">
          {albums.map((album) => (
            <Button
              key={album.id}
              variant={selectedAlbum === album.id ? "default" : "outline"}
              onClick={() => setSelectedAlbum(album.id)}
              className="transition-all"
            >
              {album.name}
              <Badge variant="secondary" className="ml-2">
                {album.id === 'todos' 
                  ? galleryImages.length 
                  : galleryImages.filter(img => img.album === album.id).length}
              </Badge>
            </Button>
          ))}
        </div>
        <p className="mt-4 text-muted-foreground">
          {albums.find(a => a.id === selectedAlbum)?.description}
        </p>
      </section>

      {/* Grid de Imágenes */}
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredImages.map((image, index) => (
            <Card 
              key={image.id} 
              className="overflow-hidden cursor-pointer group"
              onClick={() => handleImageClick(image, index)}
            >
              <CardContent className="p-0">
                <div className="relative aspect-square">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 group-hover:brightness-110 transition-all duration-300"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Modal con navegación */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-6xl max-h-[95vh] overflow-hidden">
          {selectedImage && (
            <>
              <DialogHeader>
                <DialogTitle className='font-headline text-2xl'>
                  {selectedImage.alt}
                </DialogTitle>
                <DialogDescription>
                  Imagen {currentImageIndex + 1} de {filteredImages.length}
                </DialogDescription>
              </DialogHeader>
              <div className="relative">
                <div className="relative w-full rounded-lg overflow-hidden bg-muted/20">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-contain max-h-[70vh]"
                    priority
                  />
                </div>
                
                {/* Botones de navegación */}
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                  onClick={goToPreviousImage}
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                  onClick={goToNextImage}
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
