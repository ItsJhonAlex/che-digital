'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Home,
  BookOpenText,
  ScrollText,
  Camera,
  Library,
  Video,
  Calendar,
  Link as LinkIcon,
  BrainCircuit,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Inicio', icon: Home },
  { href: '/produccion-cientifica', label: 'Producción Científica', icon: BookOpenText },
  { href: '/biografia', label: 'Biografía', icon: ScrollText },
  { href: '/galeria', label: 'Galería Fotográfica', icon: Camera },
  { href: '/biblioteca', label: 'Biblioteca Digital', icon: Library },
  { href: '/videoteca', label: 'Videoteca', icon: Video },
  { href: '/actividades', label: 'Actividades', icon: Calendar },
  { href: '/vinculos', label: 'Vínculos Académicos', icon: LinkIcon },
  { href: '/summarizer', label: 'Herramienta AI', icon: BrainCircuit },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={{ children: item.label, className: 'font-body' }}
          >
            <Link href={item.href}>
              <item.icon />
              <span className="font-body">{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
