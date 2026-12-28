import { Component, signal, afterNextRender, inject, DestroyRef } from '@angular/core';
import { Profile } from "./profile/profile";
import { SkillsComponent } from "./skills/skills";
import { ProjectsComponent } from "./projects/projects";
import { RetrospectivaComponent } from "./retrospectiva/retrospectiva";
import { ExperienceComponent } from "./experience/experience";
import { ContactComponent } from "./contact/contact";

@Component({
  selector: 'app-root',
  imports: [Profile, SkillsComponent, ProjectsComponent, RetrospectivaComponent, ExperienceComponent, ContactComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cv-scarlet-design');
  protected readonly currentSection = signal('perfil');
  /** Marcador arcade: cada sección del CV vale puntos. */
  protected readonly score = signal('000000');
  /** Encendido mientras el marcador gira. */
  protected readonly scoreGlow = signal(false);

  private readonly sections = ['perfil', 'habilidades', 'trayectoria', 'proyectos', 'retrospectiva', 'contacto'];

  /** Puntos por nivel alcanzado: pasando el umbral sube la partida. */
  private readonly sectionScore: Record<string, number> = {
    perfil: 0,
    habilidades: 250,
    trayectoria: 550,
    proyectos: 950,
    retrospectiva: 1500,
    contacto: 2500,
  };

  private readonly destroyRef = inject(DestroyRef);
  private scoreTimer: ReturnType<typeof setInterval> | null = null;
  private scoreNow = 0;
  private scoreTarget = 0;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.scoreTimer !== null) clearInterval(this.scoreTimer);
    });

    afterNextRender(() => {
      // Algo más que el scroll-margin-top de las secciones (4.75rem = 76px):
      // si no, al saltar por el menú sigue contando la sección anterior.
      const topOffset = 80;

      const visible = new Set<string>();

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) visible.add(e.target.id);
            else visible.delete(e.target.id);
          });

          for (const id of this.sections) {
            if (visible.has(id)) {
              if (this.currentSection() !== id) {
                this.currentSection.set(id);
                this.crankTo(this.sectionScore[id] ?? 0);
              }
              break;
            }
          }
        },
        { rootMargin: `-${topOffset}px 0px -40% 0px`, threshold: 0 }
      );

      this.sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    });
  }

  /** Hace girar el marcador hasta el valor objetivo, a pasos crudos. */
  private crankTo(target: number) {
    this.scoreTarget = target;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.scoreNow = target;
      this.score.set(String(target).padStart(6, '0'));
      return;
    }

    this.scoreGlow.set(true);
    if (this.scoreTimer === null) {
      this.scoreTimer = setInterval(() => this.tickScore(), 46);
    }
  }

  private tickScore() {
    if (this.scoreNow === this.scoreTarget) return;

    // Pasos cada vez más finos: arranque de ruleta que se asienta.
    const diff = this.scoreTarget - this.scoreNow;
    const step = diff > 160
      ? Math.max(24, Math.ceil(diff / 4))
      : Math.max(1, Math.ceil(diff / 3));
    this.scoreNow = Math.min(this.scoreNow + step, this.scoreTarget);
    this.score.set(String(this.scoreNow).padStart(6, '0'));

    if (this.scoreNow === this.scoreTarget) {
      if (this.scoreTimer !== null) clearInterval(this.scoreTimer);
      this.scoreTimer = null;
      this.scoreGlow.set(false);
    }
  }
}
