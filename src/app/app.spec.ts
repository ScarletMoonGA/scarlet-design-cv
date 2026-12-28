import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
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
    expect(compiled.querySelector('h1')?.textContent).toContain('SCARLET');
  });

  it('should open the project room as a modal and restore focus on close', async () => {
    const fixture = TestBed.createComponent(App);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const opener = root.querySelector<HTMLButtonElement>('#proyectos button')!;

    opener.focus();
    opener.click();
    fixture.detectChanges();
    const room = root.querySelector('dialog')!;
    expect(room.matches(':modal')).toBeTrue();
    expect(room.contains(document.activeElement)).toBeTrue();

    const closed = new Promise((resolve) => room.addEventListener('close', resolve));
    room.querySelector('button')!.click();
    await closed;
    fixture.detectChanges();
    expect(root.querySelector('dialog')).toBeNull();
    expect(document.activeElement).toBe(opener);
    expect(document.body.style.overflow).toBe('');
  });
});
