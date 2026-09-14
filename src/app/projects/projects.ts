import {
  ChangeDetectionStrategy,
  Component,
  signal,
  viewChild,
  effect,
  ElementRef,
  HostListener,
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
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');

  private lastFocus: HTMLElement | null = null;

  constructor() {
    effect(() => {
      const p = this.selected();
      const btn = this.closeBtn();
      if (p) {
        // Bloquear el fondo y llevar el foco a la ficha.
        this.lastFocus = document.activeElement as HTMLElement;
        btn?.nativeElement.focus();
        document.body.style.overflow = 'hidden';
      } else {
        // Devolver el scroll y el foco a la carta que abrió la partida.
        document.body.style.overflow = '';
        this.lastFocus?.focus();
      }
    });
  }

  ngOnDestroy() {
    document.body.style.overflow = '';
  }

  open(p: Project) {
    this.selected.set(p);
  }

  close() {
    this.selected.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.selected.set(null);
  }
}