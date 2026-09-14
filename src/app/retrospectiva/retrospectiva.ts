import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface RetroProject {
  title: string;
  /** Narrativa en pasado: describe el proyecto como parte del viaje. */
  description: string;
  /** Periodo datado, formato libre: "2018", "2023–2025". */
  period: string;
  /** Tipo de vínculo con el cliente: 'encargo' por defecto, 'Prácticas', 'Contrato'. */
  relation?: string;
  /** Dato de cliente unido al proyecto (tipo_de_dato: información del cliente). */
  client?: string;
  imageUrl?: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  status: 'Completado' | 'En desarrollo';
}

@Component({
  selector: 'retrospectiva',
  templateUrl: './retrospectiva.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RetrospectivaComponent {
  /**
   * RETROSPECTIVA — el viaje en orden cronológico.
   * Proyectos pasados (prácticas y trabajo por contrato).
   * Las imágenes son opcionales: si `imageUrl` está vacío se muestra
   * una ficha de archivo con el año.
   */
  readonly projects = signal<RetroProject[]>([
    {
      title: 'Soporte informático',
      period: '2018',
      relation: 'Prácticas',
      client: 'Centro Sociosanitario Nuestra Señora del Carmen',
      imageUrl: 'assets/logo-carmen.jpg',
      description:
        'Asistí el mantenimiento tecnológico del centro: configuré equipos para el personal, diagnostiqué y reparé hardware e impresoras, tendí cableado y administré sistemas Windows.',
      tags: ['Windows', 'Hardware', 'Redes'],
      status: 'Completado',
    },
    {
      title: 'Desarrollo de videojuegos',
      period: '2020',
      relation: 'Prácticas',
      client: 'LabLENI · Universidad Politécnica de Valencia',
      imageUrl: 'assets/logo-lableni.webp',
      description:
        'Programé la lógica del juego en C#: control de personajes, animaciones y físicas, gestión de escenas y guardado de datos. Mi primera inmersión real escribiendo código.',
      tags: ['C#', 'Gameplay', 'Unity'],
      status: 'Completado',
    },
    {
      title: 'Desarrollador FullStack',
      period: '2023–2025',
      relation: 'Jornada Completa',
      client: 'I+D Solutions',
      imageUrl: 'assets/logo-imasd.png',
      description:
        'Colaboré en aplicaciones con Angular, Ionic y Syncfusion, construí APIs REST en Node.js, administré WordPress y PrestaShop y apliqué SEO/SEM al posicionamiento de la web.',
      tags: ['Angular', 'Ionic', 'Node.js', 'WordPress'],
      status: 'Completado',
    },
  ]);
}