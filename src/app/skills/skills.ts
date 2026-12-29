import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface Skill {
  name: string;
  /** Dónde la he usado y para qué. */
  uses: { where: string; how: string }[];
}

@Component({
  selector: 'skills',
  templateUrl: './skills.html',
  styleUrl: './skills.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  readonly skills: Skill[] = [
    {
      name: 'Angular',
      uses: [
        { where: 'I+D Solutions', how: 'Aplicaciones de empresa durante dos años' },
        { where: 'Nipstamp', how: 'Guía de Japón con páginas prerenderizadas' },
        { where: 'Finance Hub', how: 'Pantallas de una aplicación de escritorio' },
        { where: 'Ludiverse', how: 'Biblioteca de juegos de mesa' },
        { where: 'Este portafolio', how: 'La página que estás viendo' },
      ],
    },
    {
      name: 'TypeScript',
      uses: [
        { where: 'Nipstamp', how: 'Toda la aplicación' },
        { where: 'Finance Hub', how: 'Pantallas, base de datos y copias de seguridad' },
        { where: 'Ludiverse', how: 'Toda la aplicación' },
        { where: 'Este portafolio', how: 'Toda la página' },
      ],
    },
    {
      name: 'Node.js',
      uses: [{ where: 'I+D Solutions', how: 'APIs REST y módulos de backend' }],
    },
    {
      name: 'APIs REST',
      uses: [{ where: 'I+D Solutions', how: 'Diseño en Node.js y consumo desde Angular' }],
    },
    {
      name: 'MySQL',
      uses: [{ where: 'I+D Solutions', how: 'Base de datos de los módulos full stack' }],
    },
    {
      name: 'Supabase',
      uses: [
        { where: 'Nipstamp', how: 'Datos de la aplicación' },
        { where: 'Ludiverse', how: 'Datos de la aplicación' },
      ],
    },
    {
      name: 'SQLite',
      uses: [{ where: 'Finance Hub', how: 'Datos guardados solo en el PC, con migraciones' }],
    },
    {
      name: 'Electron',
      uses: [{ where: 'Finance Hub', how: 'Aplicación de escritorio para Windows' }],
    },
    {
      name: 'Ionic',
      uses: [{ where: 'I+D Solutions', how: 'Nuevas funcionalidades en aplicaciones' }],
    },
    {
      name: 'Tailwind CSS',
      uses: [{ where: 'Este portafolio', how: 'Base de los estilos' }],
    },
    {
      name: 'Tests con Vitest',
      uses: [{ where: 'Finance Hub', how: 'Más de 300 tests' }],
    },
    {
      name: 'WordPress',
      uses: [{ where: 'I+D Solutions', how: 'Cuatro webs corporativas publicadas' }],
    },
    {
      name: 'PrestaShop',
      uses: [{ where: 'I+D Solutions', how: 'Desarrollo y administración de webs' }],
    },
    {
      name: 'SEO y SEM',
      uses: [{ where: 'I+D Solutions', how: 'Un 15 % más de posicionamiento orgánico' }],
    },
    {
      name: 'C# y Unity',
      uses: [{ where: 'LabLENI', how: 'Lógica, físicas y animaciones de un juego' }],
    },
  ];

  readonly selected = signal(this.skills[0]);
}
