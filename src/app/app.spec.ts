import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Profile } from './profile/profile';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  // Destruir la página con una transición a medias cierra a veces el Chrome de los tests.
  afterEach(async () => {
    await (document as Document & { activeViewTransition?: ViewTransition | null }).activeViewTransition?.finished;
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Roberto Leonard Tobias');
  });

  it('should open a project screenshot as a modal and restore focus on close', async () => {
    const fixture = TestBed.createComponent(App);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const opener = root.querySelector<HTMLButtonElement>('#proyectos button')!;
    const viewer = root.querySelector('dialog')!;
    const until = async (done: () => boolean) => {
      while (!done()) await new Promise((resolve) => setTimeout(resolve, 20));
    };

    opener.focus();
    opener.click();
    await until(() => viewer.matches(':modal'));
    expect(viewer.textContent).toContain('Nipstamp');
    expect(viewer.contains(document.activeElement)).toBeTrue();

    viewer.querySelector('button')!.click();
    await until(() => !viewer.open);
    expect(document.activeElement).toBe(opener);
  });

  it('should show where the chosen skill was used', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const button = [...root.querySelectorAll<HTMLButtonElement>('#habilidades button')].find((b) => b.textContent === 'Electron')!;

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(root.querySelector('.panel')?.textContent).toContain('Finance Hub');
  });

  it('should keep the name width inside the limits of the typeface', () => {
    const fixture = TestBed.createComponent(Profile);
    fixture.detectChanges();
    const profile = fixture.componentInstance;

    profile.setStretch(500);
    expect(profile.stretch()).toBe(125);
    profile.setStretch(0);
    expect(profile.stretch()).toBe(62);
  });

  it('should switch the theme and remember it', async () => {
    const root = document.documentElement;
    const saved = localStorage.getItem('theme');
    root.dataset['theme'] = 'light';
    try {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.theme')!;
      expect(button.getAttribute('aria-label')).toBe('Cambiar a modo oscuro');

      button.click();
      while (root.dataset['theme'] !== 'dark') await new Promise((resolve) => setTimeout(resolve, 20));
      fixture.detectChanges();
      expect(getComputedStyle(root).colorScheme).toBe('dark');
      expect(localStorage.getItem('theme')).toBe('dark');
      expect(button.getAttribute('aria-label')).toBe('Cambiar a modo claro');
    } finally {
      delete root.dataset['theme'];
      if (saved === null) localStorage.removeItem('theme');
      else localStorage.setItem('theme', saved);
    }
  });
});
