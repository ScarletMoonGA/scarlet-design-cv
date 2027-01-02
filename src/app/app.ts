import { ApplicationRef, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { Profile } from './profile/profile';
import { ProjectsComponent } from './projects/projects';
import { ExperienceComponent } from './experience/experience';
import { SkillsComponent } from './skills/skills';
import { EducationComponent } from './education/education';
import { ContactComponent } from './contact/contact';

@Component({
  selector: 'app-root',
  imports: [Profile, ProjectsComponent, ExperienceComponent, SkillsComponent, EducationComponent, ContactComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly nav = [
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'formacion', label: 'Formación' },
  ];
  protected readonly currentSection = signal('');

  private readonly app = inject(ApplicationRef);
  private readonly systemDark = matchMedia('(prefers-color-scheme: dark)');
  /** data-theme lo pone index.html con lo elegido en otra visita; sin él, manda el equipo. */
  protected readonly dark = signal(
    document.documentElement.dataset['theme']
      ? document.documentElement.dataset['theme'] === 'dark'
      : this.systemDark.matches
  );

  constructor() {
    const followSystem = (e: MediaQueryListEvent) => {
      if (!document.documentElement.dataset['theme']) this.dark.set(e.matches);
    };
    this.systemDark.addEventListener('change', followSystem);
    inject(DestroyRef).onDestroy(() => this.systemDark.removeEventListener('change', followSystem));

    afterNextRender(() => {
      const sections = document.querySelectorAll('section[id]');
      const visible = new Set<string>();

      const observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) visible.add(e.target.id);
            else visible.delete(e.target.id);
          }
          const first = [...sections].find((s) => visible.has(s.id));
          if (first) this.currentSection.set(first.id);
        },
        // Algo más que el scroll-padding-top (4rem = 64px): si no, al saltar
        // por el menú sigue contando la sección anterior.
        { rootMargin: '-68px 0px -40% 0px' }
      );
      sections.forEach((s) => observer.observe(s));
    });
  }

  protected toggleTheme() {
    const theme = this.dark() ? 'light' : 'dark';
    const apply = () => {
      document.documentElement.dataset['theme'] = theme;
      this.dark.set(theme === 'dark');
      this.app.tick();
    };
    if ('startViewTransition' in document) {
      // ready falla si otra transición la interrumpe; el cambio se aplica igual.
      document.startViewTransition(apply).ready.catch(() => {});
    } else apply();

    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Almacenamiento bloqueado: el cambio dura solo esta visita.
    }
  }
}
