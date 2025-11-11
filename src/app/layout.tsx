import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { AppLogo } from '@/components/app-logo';
import { MainNav } from '@/components/main-nav';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Che Digital',
  description: 'Sitio web de la Cátedra Ernesto Guevara de la Serna',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&family=Literata:ital,opsz,wght@0,7..72,200..900;1,7..72,200..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <Sidebar collapsible="icon">
            <SidebarHeader>
              <AppLogo />
            </SidebarHeader>
            <Separator />
            <SidebarContent>
              <MainNav />
            </SidebarContent>
            <SidebarFooter>
              <p className="text-xs text-sidebar-foreground/50 p-2 group-data-[collapsible=icon]:hidden">
                © {new Date().getFullYear()} Cátedra Che Guevara
              </p>
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <header className="flex items-center p-2 border-b md:hidden sticky top-0 bg-background/80 backdrop-blur-sm z-10">
              <SidebarTrigger />
              <AppLogo className="mx-auto text-primary" />
            </header>
            {children}
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
