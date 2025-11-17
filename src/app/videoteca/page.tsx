'use client';

import { useState } from 'react';
import { videos } from '@/lib/videos-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Video, PlayCircle, Clock, Calendar } from 'lucide-react';

export default function VideoLibraryPage() {
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePlayVideo = (video: typeof videos[0]) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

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
        {videos.map((video) => (
          <Card key={video.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
            <CardContent className="p-0 relative cursor-pointer" onClick={() => handlePlayVideo(video)}>
              <div className="aspect-video relative bg-black">
                <video
                  src={video.videoUrl}
                  className="w-full h-full object-cover"
                  preload="metadata"
                  muted
                  onLoadedMetadata={(e) => {
                    const videoElement = e.currentTarget;
                    // Seleccionar un momento aleatorio entre 10% y 50% del video
                    const randomTime = videoElement.duration * (0.1 + Math.random() * 0.4);
                    videoElement.currentTime = randomTime;
                  }}
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors duration-300">
                  <PlayCircle className="h-20 w-20 text-white opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 drop-shadow-lg" />
                </div>
              </div>
            </CardContent>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">{video.category}</Badge>
                {video.duration && (
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {video.duration}
                  </Badge>
                )}
              </div>
              <CardTitle className="font-headline text-lg mb-2">{video.title}</CardTitle>
              <CardDescription className="text-sm mb-3">{video.description}</CardDescription>
              {video.year && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{video.year}</span>
                </div>
              )}
              <Button 
                className="w-full mt-4"
                onClick={() => handlePlayVideo(video)}
              >
                <PlayCircle className="mr-2 h-4 w-4" />
                Reproducir
              </Button>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Modal con reproductor de video */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-6xl max-h-[95vh] p-0">
          {selectedVideo && (
            <>
              <DialogHeader className="p-6 pb-4">
                <DialogTitle className="text-2xl font-headline">
                  {selectedVideo.title}
                </DialogTitle>
                <div className="flex items-center gap-2 flex-wrap pt-2">
                  <Badge variant="secondary">{selectedVideo.category}</Badge>
                  {selectedVideo.year && (
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {selectedVideo.year}
                    </Badge>
                  )}
                  {selectedVideo.duration && (
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {selectedVideo.duration}
                    </Badge>
                  )}
                </div>
              </DialogHeader>
              <div className="w-full px-6 pb-6">
                <video
                  src={selectedVideo.videoUrl}
                  controls
                  className="w-full rounded-lg"
                  controlsList="nodownload"
                  style={{ maxHeight: 'calc(95vh - 200px)' }}
                >
                  Tu navegador no soporta la reproducción de video.
                </video>
                <p className="mt-4 text-sm text-muted-foreground">
                  {selectedVideo.description}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
