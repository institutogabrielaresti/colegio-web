import { ChangeDetectorRef, Component, DestroyRef, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, exhaustMap, map, of, timer } from 'rxjs';
import { hojaNoticias } from './fuente-noticias';
import { Noticia, procesarNoticias } from './noticias';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class InicioComponent {
  private readonly vista = inject(ChangeDetectorRef);
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  readonly heroImage = 'assets/Edificio_IGA.webp';
  readonly mostrarInscripciones = false;
  readonly bannerImage = 'assets/fondo-inscripciones.webp';

  alianzasEnPausa = false;
  noticias: Noticia[] = [];
  estadoNoticias: 'cargando' | 'lista' | 'error' = 'cargando';

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    timer(0, 60_000).pipe(
      exhaustMap(() => this.http.get(hojaNoticias + '?output=csv', {
        responseType: 'text',
        timeout: 10000,
      }).pipe(
        map(procesarNoticias),
        catchError(() => of(null)),
      )),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe((noticias) => {
      this.noticias = noticias ?? [];
      this.estadoNoticias = noticias === null ? 'error' : 'lista';
      this.vista.markForCheck();
    });
  }
}
