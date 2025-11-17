'use client';

import { books } from '@/lib/books-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Library, FileText, Book as BookIcon, Download, Eye } from 'lucide-react';

export default function DigitalLibraryPage() {
  const handleViewBook = (book: typeof books[0]) => {
    // Abrir el PDF en una nueva pestaña
    window.open(book.pdfUrl, '_blank');
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'book': return <BookIcon className="h-5 w-5" />;
      case 'article': return <FileText className="h-5 w-5" />;
      case 'document': return <FileText className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      book: 'Libro',
      article: 'Artículo',
      document: 'Documento',
      journal: 'Revista',
    };
    return labels[type] || type;
  };

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-12 text-center">
        <Library className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-headline font-bold tracking-tight md:text-5xl">
          Biblioteca Digital
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Acceso a publicaciones, libros y documentos especializados para enriquecer la comprensión crítica del legado guevarista.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <Card key={book.id} className="flex flex-col hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <Badge variant="secondary" className="flex items-center gap-1">
                  {getTypeIcon(book.type)}
                  {getTypeLabel(book.type)}
                </Badge>
                <Badge variant="outline">{book.category}</Badge>
              </div>
              <CardTitle className="font-headline text-xl">{book.title}</CardTitle>
              <CardDescription className="font-semibold">{book.author}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground text-sm mb-4">{book.description}</p>
              {(book.year || book.pages) && (
                <div className="flex gap-4 text-xs text-muted-foreground">
                  {book.year && <span>Año: {book.year}</span>}
                  {book.pages && <span>Páginas: {book.pages}</span>}
                </div>
              )}
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button 
                variant="default" 
                className="flex-1"
                onClick={() => handleViewBook(book)}
              >
                <Eye className="mr-2 h-4 w-4" />
                Leer
              </Button>
              <Button 
                variant="outline"
                asChild
              >
                <a href={book.pdfUrl} download>
                  <Download className="h-4 w-4" />
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
}
