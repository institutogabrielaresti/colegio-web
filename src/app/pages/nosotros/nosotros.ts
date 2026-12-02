import { Component, OnInit, OnDestroy, inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nosotros.html',
  styleUrls: ['./nosotros.css']
})
export class NosotrosComponent implements OnInit, OnDestroy {

  private platformId = inject(PLATFORM_ID);
  private cd = inject(ChangeDetectorRef);

  imagenSeleccionada: string | null = null;
  currentIndex = 0;
  private intervaloId: ReturnType<typeof setInterval> | undefined;
  enPausa = true;

  galeria: string[] = [
    'assets/galeria/imagen1.webp',
    'assets/galeria/imagen2.webp',
    'assets/galeria/imagen3.webp',
    'assets/galeria/imagen4.webp',
    'assets/galeria/imagen5.webp'
  ];

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      this.iniciarCarrusel();
    }
  }

  ngOnDestroy(): void {
    this.pausar();
  }

  iniciarCarrusel(): void {
    if (this.intervaloId !== undefined) return;
    this.enPausa = false;
    this.intervaloId = setInterval(() => {
      this.currentIndex =
        (this.currentIndex + 1) % this.galeria.length;

      // 👇 Forzar actualización de vista
      this.cd.detectChanges();

    }, 4000);
  }

  siguiente(): void {
    this.currentIndex =
      (this.currentIndex + 1) % this.galeria.length;
  }

  anterior(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.galeria.length) % this.galeria.length;
  }

  irA(index: number): void {
    this.currentIndex = index;
  }


  pausar(): void {
    clearInterval(this.intervaloId);
    this.intervaloId = undefined;
    this.enPausa = true;
  }

  abrirImagen(img: string, dialogo: HTMLDialogElement): void {
    this.pausar();
    this.imagenSeleccionada = img;
    dialogo.showModal();
  }
}
