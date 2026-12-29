import { Component, NgZone, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';

@Component({
  selector: 'contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {
  formData = { name: '', email: '', message: '' };
  loading = false;
  toast: { type: 'success' | 'error'; message: string } | null = null;

  private toastTimer?: ReturnType<typeof setTimeout>;

  constructor(private ngZone: NgZone, private cdr: ChangeDetectorRef) {}

  /** Formato de email mínimo: algo@algo.dominio */
  private readonly emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  onSubmit(event: Event) {
    const name = this.formData.name.trim();
    const email = this.formData.email.trim();
    const message = this.formData.message.trim();

    // 1 · Campos obligatorios
    if (!name || !email || !message) {
      this.ngZone.run(() => {
        this.showToast('error', 'Rellena tu nombre, tu correo y el mensaje');
        this.loading = false;
        this.cdr.markForCheck();
      });
      return;
    }

    // 2 · Formato de email
    if (!this.emailRegex.test(email)) {
      this.ngZone.run(() => {
        this.showToast('error', 'Escribe un correo válido, p. ej. nombre@correo.com');
        this.loading = false;
        this.cdr.markForCheck();
      });
      return;
    }

    event.preventDefault();
    this.loading = true;

    emailjs.send(
      'service_fx99cjv',
      'template_n8zr2l6',
      { name, email, message },
      'RLWd28j8SIKKTLD6-'
    ).then(
      (result: EmailJSResponseStatus) => {
        this.ngZone.run(() => {
          this.showToast('success', 'Mensaje enviado. Te responderé pronto.');
          this.loading = false;
          this.formData = { name: '', email: '', message: '' };
          this.cdr.markForCheck();
        });
      },
      (error) => {
        this.ngZone.run(() => {
          this.showToast('error', 'No se ha podido enviar. Inténtalo de nuevo o escríbeme por LinkedIn.');
          this.loading = false;
          this.cdr.markForCheck();
        });
      }
    );
  }

  showToast(type: 'success' | 'error', message: string) {
    clearTimeout(this.toastTimer);
    // Quitar el aviso anterior reinicia la animación de salida.
    this.toast = null;
    this.cdr.detectChanges();
    this.toast = { type, message };
    this.cdr.detectChanges();

    this.toastTimer = setTimeout(() => {
      this.ngZone.run(() => {
        this.toast = null;
        this.cdr.detectChanges();
      });
    }, 4000);
  }
}
