import {
  ChangeDetectionStrategy,
  Component,
  signal,
  viewChild,
  effect,
  ElementRef,
  OnDestroy,
} from '@angular/core';

interface Project {
  title: string;
  description: string;
  /** Año de publicación: "2025", "2026". */
  period?: string;
  imageUrl?: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  status: 'Completado' | 'En desarrollo';
}

@Component({
  selector: 'projects',
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent implements OnDestroy {
  /**
   * PROYECTOS — trabajo publicado y en producción.
   * Las imágenes son opcionales: si `imageUrl` está vacío se muestra
   * una ficha de archivo con el año.
   */
  readonly projects = signal<Project[]>([
    {
      title: 'Nipstamp',
      period: '2026',
      imageUrl: 'assets/nipstamp.webp',
      description:
        'Guía de lugares de Japón con pasaporte de sellos: descubre templos, castillos y cafeterías en el mapa, sella los que visites y crea tus itinerarios. Aplicación web en Angular con páginas prerenderizadas, mapas con Leaflet y datos en Supabase.',
      tags: ['Angular', 'TypeScript', 'Supabase', 'Leaflet'],
      liveUrl: 'https://nipstamp.com/',
      status: 'Completado',
    },
    {
      title: 'Finance Hub',
      period: '2026',
      imageUrl: 'assets/finance-hub.png',
      description:
        'Aplicación de escritorio para Windows que creé para llevar mis propias finanzas: cuentas, gastos, presupuestos, ahorros e inversiones. Hecha con Angular y Electron, guarda los datos solo en el PC con SQLite y tiene más de 300 tests.',
      tags: ['Angular', 'TypeScript', 'Electron', 'SQLite', 'Vitest'],
      repoUrl: 'https://github.com/ScarletMoonGA/finance-hub',
      status: 'En desarrollo',
    },
    {
      title: 'Ludiverse',
      period: '2026',
      imageUrl: 'assets/ludiverse.png',
      description:
        'Biblioteca digital de juegos de mesa: busca títulos, añádelos a tu colección propia y mantén una lista de deseos. Aplicación web en Angular con los datos gestionados en Supabase.',
      tags: ['Angular', 'TypeScript', 'Supabase'],
      liveUrl: 'https://ludiverse.netlify.app/',
      status: 'Completado',
    },
    {
      title: 'Este portafolio',
      period: '2025',
      imageUrl: 'assets/CV-Portfolio.png',
      description:
        'Carta de presentación interactiva en Angular, TypeScript y Tailwind. Diseñada para ser responsiva, accesible y con una identidad propia que no se parece a ninguna plantilla.',
      tags: ['Angular', 'TypeScript', 'Tailwind CSS', 'Standalone'],
      repoUrl: 'https://github.com/ScarletMoonGA/scarlet-design-cv',
      status: 'Completado',
    },
  ]);

  /** Ficha elegida: la partida que se está jugando en la sala. */
  readonly selected = signal<Project | null>(null);
  private readonly room = viewChild<ElementRef<HTMLDialogElement>>('room');

  constructor() {
    effect(() => {
      // showModal() da de serie el foco atrapado, Escape y la vuelta del foco al cerrar.
      const room = this.room()?.nativeElement;
      if (room && !room.open) room.showModal();
      document.body.style.overflow = room ? 'hidden' : '';
    });
  }

  ngOnDestroy() {
    document.body.style.overflow = '';
  }

  open(p: Project) {
    this.selected.set(p);
  }
}
