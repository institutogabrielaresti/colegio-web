import { ChangeDetectorRef, Component, DestroyRef, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
  readonly bannerImage = 'assets/fondo-inscripciones.webp';

  alianzasEnPausa = false;
  noticias: Noticia[] = [];
  estadoNoticias: 'cargando' | 'lista' | 'error' = 'cargando';

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    this.http.get(hojaNoticias + '?output=csv', {
      responseType: 'text',
      timeout: 10000,
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (datos) => {
        try {
          this.noticias = procesarNoticias(datos);
          this.estadoNoticias = 'lista';
        } catch {
          this.estadoNoticias = 'error';
        }
        this.vista.markForCheck();
      },
      error: () => {
        this.estadoNoticias = 'error';
        this.vista.markForCheck();
      },
    });
  }
}
