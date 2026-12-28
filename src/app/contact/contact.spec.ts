import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ContactComponent } from './contact';

describe('ContactComponent', () => {
  it('should keep a new toast for its full time even if another was showing', fakeAsync(() => {
    const contact = TestBed.createComponent(ContactComponent).componentInstance;

    contact.showToast('error', 'primero');
    tick(3000);
    contact.showToast('error', 'segundo');
    tick(3000);
    expect(contact.toast?.message).toBe('segundo');

    tick(1000);
    expect(contact.toast).toBeNull();
  }));
});
