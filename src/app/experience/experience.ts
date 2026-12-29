import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Job {
  role: string;
  company: string;
  period: string;
  description: string[];
  /** Webs publicadas durante esa etapa. */
  sites?: string[];
}

@Component({
  selector: 'experience',
  templateUrl: './experience.html',
  styleUrl: './experience.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  readonly experiences: Job[] = [
    {
      role: 'Desarrollador full stack',
      company: 'I+D Solutions, Valencia',
      period: 'Septiembre 2023 a octubre 2025',
      description: [
        'Reduje un 30 % el tiempo de carga de las aplicaciones web con optimizaciones en Angular y llamadas a APIs REST con lazy loading y caché.',
        'Aumenté un 40 % la cobertura funcional del sistema con módulos full stack en Node.js y MySQL, siguiendo una arquitectura de microservicios.',
        'Mejoré un 15 % el posicionamiento orgánico de páginas web con SEO técnico y SEM.',
        'Colaboré en nuevas funcionalidades de aplicaciones hechas con Angular, Ionic y Syncfusion.',
        'Desarrollé y administré webs en WordPress y PrestaShop, adaptando diseño y funciones a cada negocio.',
      ],
      sites: ['gquatre.com', 'asefilco.com', 'bidonesballester.eu', 'bricoquality.com'],
    },
    {
      role: 'Prácticas de desarrollo de videojuegos',
      company: 'LabLENI, Universidad Politécnica de Valencia',
      period: 'Marzo a junio de 2020',
      description: [
        'Programé en C# y Unity la lógica del juego: control de personajes, animaciones, físicas, gestión de escenas y guardado de datos.',
      ],
    },
    {
      role: 'Prácticas de técnico informático',
      company: 'Centro Sociosanitario Nuestra Señora del Carmen',
      period: 'Marzo a junio de 2018',
      description: [
        'Atendí incidencias presenciales, configuré equipos y sistemas Windows, reparé ordenadores e impresoras y tendí cableado de red.',
      ],
    },
  ];
}
