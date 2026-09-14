import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface Skill {
  name: string;
  icon: string;
  /** Nivel de dominio 0–100, pintado como barra de puntos de HP. */
  level: number;
}

interface SkillCategory {
  name: string;
  skills: Skill[];
}

@Component({
  selector: 'skills',
  templateUrl: './skills.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  readonly skillCategories = signal<SkillCategory[]>([
    {
      name: 'Frontend',
      skills: [
        { name: 'Angular', icon: 'fab fa-angular', level: 90 },
        { name: 'TypeScript', icon: 'fas fa-code', level: 90 },
        { name: 'HTML5', icon: 'fab fa-html5', level: 95 },
        { name: 'CSS3', icon: 'fab fa-css3-alt', level: 85 },
        { name: 'Tailwind CSS', icon: 'fas fa-palette', level: 80 },
        { name: 'JavaScript (ESNext)', icon: 'fab fa-js', level: 85 }
      ]
    },
    {
      name: 'Backend',
      skills: [
        { name: 'Node.js', icon: 'fab fa-node-js', level: 80 },
        { name: 'Firebase', icon: 'fas fa-database', level: 70 },
        { name: 'MongoDB', icon: 'fas fa-database', level: 72 },
        { name: 'REST APIs', icon: 'fas fa-network-wired', level: 85 }
      ]
    },
    {
      name: 'CMS',
      skills: [
        { name: 'Wordpress', icon: 'fab fa-wordpress', level: 90 },
        { name: 'Shopify', icon: 'fab fa-shopify', level: 60 }
      ]
    },
    {
      name: 'Herramientas y DevOps',
      skills: [
        { name: 'IA', icon: 'fas fa-brain', level: 75 },
        { name: 'SEO', icon: 'fa-solid fa-s', level: 85 },
        { name: 'SEM', icon: 'fa-solid fa-s', level: 80 }
      ]
    }
  ]);
}