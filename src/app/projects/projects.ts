import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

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
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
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
}