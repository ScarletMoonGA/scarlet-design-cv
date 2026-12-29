import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'education',
  templateUrl: './education.html',
  styleUrl: './education.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationComponent {
  readonly studies = [
    { year: '2023', degree: 'Grado superior en Desarrollo de Aplicaciones Web', school: 'CIPFP Faitanar' },
    { year: '2020', degree: 'Grado superior en Desarrollo de Aplicaciones Multiplataforma', school: 'PROGRESA' },
    { year: '2018', degree: 'Grado medio en Sistemas Microinformáticos y Redes', school: 'PROGRESA' },
  ];
  readonly languages = [
    { name: 'Español', level: 'Nativo' },
    { name: 'Rumano', level: 'Nativo' },
    { name: 'Inglés', level: 'Básico' },
  ];
}
