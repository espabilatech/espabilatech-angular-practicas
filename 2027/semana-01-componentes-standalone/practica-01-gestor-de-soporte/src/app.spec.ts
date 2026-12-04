import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { App } from './app';

describe('Cola de soporte en el DOM', () => {
  it('lista y filtra con cuatro botones y refleja el botón activo', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(host.querySelectorAll('button'));
    expect(buttons.map(button => button.textContent?.trim())).toEqual(
      ['Todas', 'Abierto', 'En progreso', 'Resuelto'],
    );
    expect(host.querySelectorAll('li')).toHaveLength(4);
    expect(host.textContent).toContain('Error de conexión');
    expect(host.textContent).toContain('Prioridad alta');
    for (const [index, count] of [[1, 2], [2, 1], [3, 1], [0, 4]]) {
      buttons[index].click();
      fixture.detectChanges();
      expect(host.querySelectorAll('li')).toHaveLength(count);
      expect(host.querySelector('[role="status"]')?.textContent).toContain(String(count));
      expect(buttons.map(button => button.getAttribute('aria-pressed'))).toEqual(
        buttons.map((_, position) => String(position === index)),
      );
    }
  });

  it('muestra la rama vacía si se recibe un filtro desconocido', () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.setStatusFilter('desconocido');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelectorAll('li')).toHaveLength(0);
    expect(host.textContent).toContain('No hay solicitudes para mostrar.');
  });
});
