import { Component, ElementRef, afterNextRender, signal, viewChild } from '@angular/core';

/** Límites del eje de anchura (wdth) de la tipografía Archivo. */
const MIN = 62;
const MAX = 125;

@Component({
  selector: 'profile',
  templateUrl: './profile.html',
  styleUrl: './profile.css',
  host: { '(window:resize)': 'measure()' },
})
export class Profile {
  protected readonly min = MIN;
  protected readonly max = MAX;
  readonly stretch = signal(MIN);
  protected readonly size = signal('');
  private readonly name = viewChild.required<ElementRef<HTMLElement>>('name');
  /** Ancho en píxeles del nombre en los dos extremos, mientras se arrastra. */
  private drag: { narrow: number; wide: number } | null = null;
  private touched = false;

  constructor() {
    afterNextRender(async () => {
      await document.fonts.ready;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.setStretch(MAX);
      else this.intro(performance.now());
    });
  }

  /** Única animación de entrada: el marco se estira y el nombre lo llena. */
  private intro(start: number) {
    const step = (now: number) => {
      if (this.touched) return;
      const t = Math.min(Math.max((now - start) / 1300, 0), 1);
      this.setStretch(MIN + (MAX - MIN) * (1 - (1 - t) ** 4));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  setStretch(value: number) {
    const next = Math.min(Math.max(value, MIN), MAX);
    this.name().nativeElement.style.setProperty('--stretch', `${next}%`);
    this.stretch.set(Math.round(next));
    this.measure();
  }

  protected measure() {
    const { width, height } = this.name().nativeElement.getBoundingClientRect();
    this.size.set(`${Math.round(width)} × ${Math.round(height)}`);
  }

  protected grab(event: PointerEvent) {
    this.touched = true;
    (event.target as HTMLElement).setPointerCapture(event.pointerId);
    const before = this.stretch();
    const widthAt = (value: number) => {
      this.setStretch(value);
      return this.name().nativeElement.getBoundingClientRect().width;
    };
    this.drag = { narrow: widthAt(MIN), wide: widthAt(MAX) };
    this.setStretch(before);
  }

  protected move(event: PointerEvent) {
    if (!this.drag) return;
    const { narrow, wide } = this.drag;
    const target = event.clientX - this.name().nativeElement.getBoundingClientRect().left;
    // Sin la tipografía variable el ancho no cambia: evita dividir entre cero.
    this.setStretch(MIN + ((target - narrow) / (wide - narrow || 1)) * (MAX - MIN));
  }

  protected release() {
    this.drag = null;
  }

  protected key(event: KeyboardEvent) {
    const to: Record<string, number> = {
      ArrowLeft: this.stretch() - 5,
      ArrowDown: this.stretch() - 5,
      ArrowRight: this.stretch() + 5,
      ArrowUp: this.stretch() + 5,
      Home: MIN,
      End: MAX,
    };
    if (!(event.key in to)) return;
    event.preventDefault();
    this.touched = true;
    this.setStretch(to[event.key]);
  }
}
