import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

const dominio = 'https://institutogabrielaresti.edu.mx';

@Injectable()
export class Metadatos extends TitleStrategy {
  private readonly documento = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly titulo = inject(Title);

  override updateTitle(estado: RouterStateSnapshot): void {
    const titulo = this.buildTitle(estado);
    const ruta = estado.root.firstChild;
    if (!titulo || !ruta) return;
    const descripcion = ruta.data['descripcion'];
    const noIndex = ruta.data['noIndex'] === true;
    const url = new URL(ruta.routeConfig?.path ? '/' + ruta.routeConfig.path + '/' : '/', dominio).href;

    this.titulo.setTitle(titulo);
    for (const [name, content] of Object.entries({
      description: descripcion, 'twitter:title': titulo, 'twitter:description': descripcion,
      robots: noIndex ? 'noindex, follow' : 'index, follow',
    })) this.meta.updateTag({ name, content });
    for (const [property, content] of Object.entries({
      'og:title': titulo, 'og:description': descripcion, 'og:url': url,
    })) this.meta.updateTag({ property, content });

    const canonica = this.documento.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (noIndex) {
      canonica?.parentNode?.removeChild(canonica);
    } else {
      const enlace = canonica ?? this.documento.createElement('link');
      enlace.rel = 'canonical';
      enlace.href = url;
      if (!canonica) this.documento.head.appendChild(enlace);
    }
  }
}
