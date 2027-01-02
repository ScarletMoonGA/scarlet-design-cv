import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, inject, signal, viewChild } from '@angular/core';

interface Project {
  title: string;
  description: string;
  /** Año y, si sigue en marcha, su estado. */
  period: string;
  imageUrl: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

@Component({
  selector: 'projects',
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  readonly projects: Project[] = [
    {
      title: 'Nipstamp',
      period: '2026',
      imageUrl: 'assets/nipstamp.webp',
      description:
        'Guía de lugares de Japón con pasaporte de sellos: descubre templos, castillos y cafeterías en el mapa, sella los que visites y crea tus itinerarios. Aplicación web en Angular con páginas prerenderizadas, mapas con Leaflet y datos en Supabase, desarrollada con Claude.',
      tags: ['Angular', 'TypeScript', 'Supabase', 'Leaflet'],
      liveUrl: 'https://nipstamp.com/',
    },
    {
      title: 'Finance Hub',
      period: '2026, en desarrollo',
      imageUrl: 'assets/finance-hub.png',
      description:
        'Aplicación de escritorio para Windows con la que gestiono mis finanzas: cuentas, gastos, presupuestos, ahorros e inversiones. Programada con Claude en Angular y Electron. Guarda los datos solo en el PC con SQLite y tiene más de 300 tests.',
      tags: ['Angular', 'TypeScript', 'Electron', 'SQLite', 'Vitest'],
      repoUrl: 'https://github.com/ScarletMoonGA/finance-hub',
    },
    {
      title: 'Ludiverse',
      period: '2026',
      imageUrl: 'assets/ludiverse.png',
      description:
        'Biblioteca digital de juegos de mesa: busca títulos, añádelos a tu colección propia y mantén una lista de deseos. Aplicación web en Angular con los datos gestionados en Supabase, desarrollada con Claude.',
      tags: ['Angular', 'TypeScript', 'Supabase'],
      liveUrl: 'https://ludiverse.netlify.app/',
    },
    {
      title: 'Este portafolio',
      period: '2025',
      imageUrl: 'assets/CV-Portfolio.png',
      description:
        'Carta de presentación interactiva en Angular, TypeScript y Tailwind, desarrollada con Claude. Diseñada para ser responsiva, accesible y con una identidad propia que no se parece a ninguna plantilla.',
      tags: ['Angular', 'TypeScript', 'Tailwind CSS'],
      repoUrl: 'https://github.com/ScarletMoonGA/scarlet-design-cv',
    },
  ];

  /** Proyecto cuya captura está ampliada. */
  readonly selected = signal<Project | null>(null);
  private readonly viewer = viewChild.required<ElementRef<HTMLDialogElement>>('viewer');
  private readonly cdr = inject(ChangeDetectorRef);
  private thumb: HTMLImageElement | null = null;

  open(project: Project, thumb: HTMLImageElement) {
    this.thumb = thumb;
    thumb.style.viewTransitionName = 'shot';
    this.morph(() => {
      thumb.style.viewTransitionName = '';
      this.selected.set(project);
      this.cdr.detectChanges();
      this.viewer().nativeElement.showModal();
    });
  }

  close() {
    this.morph(() => {
      this.viewer().nativeElement.close();
      if (this.thumb) this.thumb.style.viewTransitionName = 'shot';
    })?.finished.finally(() => this.thumb?.style.removeProperty('view-transition-name'));
  }

  /** Aplica el cambio con una transición de vista, o directamente si el navegador no la tiene. */
  private morph(update: () => void): ViewTransition | undefined {
    if ('startViewTransition' in document) {
      const transition = document.startViewTransition(update);
      // ready falla si otra transición la interrumpe; el cambio se aplica igual.
      transition.ready.catch(() => {});
      return transition;
    }
    update();
    return undefined;
  }
}
