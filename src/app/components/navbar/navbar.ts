import { ChangeDetectorRef, Component, DestroyRef, HostListener, ViewEncapsulation, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface Evento {
  fecha: string;
  titulo: string;
}

export function diasDelMes(anio: number, mes: number): (number | null)[] {
  const inicio = (new Date(anio, mes, 1).getDay() + 6) % 7;
  const total = new Date(anio, mes + 1, 0).getDate();
  return Array.from({ length: inicio + total }, (_, i) => i < inicio ? null : i - inicio + 1);
}

const fechaEscolar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Monterrey', year: 'numeric', month: '2-digit', day: '2-digit',
});
const formatoMes = new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric' });

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  encapsulation: ViewEncapsulation.None,
})
export class NavbarComponent {
  private readonly vista = inject(ChangeDetectorRef);
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private eventos = new Map<string, string[]>();
  private hoy = fechaEscolar.format(new Date());
  private mes = new Date(Number(this.hoy.slice(0, 4)), Number(this.hoy.slice(5, 7)) - 1);
  private puntero: string | undefined;

  menuAbierto = false;
  scrolled = false;
  mostrarCalendario = false;
  carga: 'pendiente' | 'cargando' | 'lista' | 'error' = 'pendiente';
  diaActivo: number | null = null;
  izquierda = 0;
  borde = 0;
  debajo = true;
  espacio = 0;

  dias = diasDelMes(this.mes.getFullYear(), this.mes.getMonth());
  mesActual = formatoMes.format(this.mes);

  toggleMenu() {
    if (this.menuAbierto) this.cerrarMenu();
    else this.menuAbierto = true;
  }

  cerrarMenu() {
    this.menuAbierto = false;
    this.cerrarCalendario();
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 50;
    this.diaActivo = null;
  }

  @HostListener('window:resize')
  cerrarTooltip() {
    this.diaActivo = null;
  }

  toggleCalendario() {
    if (this.mostrarCalendario) {
      this.cerrarCalendario();
      return;
    }
    this.hoy = fechaEscolar.format(new Date());
    this.mostrarCalendario = true;
    if (this.carga === 'pendiente' || this.carga === 'error') this.cargarEventos();
  }

  cerrarCalendario() {
    this.mostrarCalendario = false;
    this.cerrarTooltip();
  }

  cambiarMes(delta: number) {
    this.mes = new Date(this.mes.getFullYear(), this.mes.getMonth() + delta);
    this.dias = diasDelMes(this.mes.getFullYear(), this.mes.getMonth());
    this.mesActual = formatoMes.format(this.mes);
    this.cerrarTooltip();
  }

  fecha(dia: number) {
    const mes = String(this.mes.getMonth() + 1).padStart(2, '0');
    return this.mes.getFullYear() + '-' + mes + '-' + String(dia).padStart(2, '0');
  }

  esHoy(dia: number) {
    return this.fecha(dia) === this.hoy;
  }

  titulos(dia: number) {
    return this.eventos.get(this.fecha(dia));
  }

  recordarPuntero(event: PointerEvent) {
    this.puntero = event.pointerType;
  }

  entrar(dia: number, event: PointerEvent) {
    if (event.pointerType === 'mouse') this.mostrarEvento(dia, event.currentTarget);
  }

  salir(event: PointerEvent) {
    if (event.pointerType === 'mouse') this.cerrarTooltip();
  }

  seleccionar(dia: number, event: MouseEvent) {
    const tipo = this.puntero;
    this.puntero = undefined;
    const mouse = tipo === 'mouse' || (!tipo && globalThis.matchMedia?.('(hover: hover) and (pointer: fine)').matches);
    if (event.detail && mouse) return;

    if (this.diaActivo === dia) this.cerrarTooltip();
    else this.mostrarEvento(dia, event.currentTarget);
  }

  private mostrarEvento(dia: number, target: EventTarget | null) {
    if (!(target instanceof HTMLElement)) return;
    const rect = target.getBoundingClientRect();
    const width = Math.min(224, window.innerWidth - 16);
    const abajo = window.innerHeight - rect.bottom - 8;
    const arriba = rect.top - 8;
    this.debajo = abajo >= 104 || abajo >= arriba;
    this.espacio = Math.max(0, this.debajo ? abajo : arriba);
    this.borde = this.debajo ? rect.bottom : window.innerHeight - rect.top;
    this.izquierda = Math.max(8, Math.min(rect.left + (rect.width - width) / 2, window.innerWidth - width - 8));
    this.diaActivo = dia;
  }

  private cargarEventos() {
    this.carga = 'cargando';
    this.http.get<{ eventos?: Evento[] }>('assets/eventos.json').pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (data) => {
        this.vista.markForCheck();
        if (!Array.isArray(data?.eventos)) {
          this.carga = 'error';
          return;
        }
        this.eventos.clear();
        for (const evento of data.eventos) {
          if (typeof evento?.fecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(evento.fecha) ||
              typeof evento.titulo !== 'string' || !evento.titulo.trim()) continue;

          const titulos = this.eventos.get(evento.fecha) ?? [];
          titulos.push(evento.titulo.trim());
          this.eventos.set(evento.fecha, titulos);
        }
        this.carga = 'lista';
      },
      error: () => {
        this.carga = 'error';
        this.vista.markForCheck();
      },
    });
  }

  @HostListener('document:click', ['$event'])
  cerrarAlSalir(event: MouseEvent) {
    if (event.target instanceof Element && !event.target.closest('.navbar')) this.cerrarMenu();
    else if (event.target instanceof Element && !event.target.closest('.calendario-item')) this.cerrarCalendario();
  }

  cancelar(event: Event, calendario: HTMLButtonElement, menu: HTMLButtonElement) {
    if (this.diaActivo !== null) this.cerrarTooltip();
    else if (this.mostrarCalendario) {
      this.cerrarCalendario();
      calendario.focus();
    } else if (this.menuAbierto) {
      this.cerrarMenu();
      menu.focus();
    } else return;
    event.stopPropagation();
  }
}
