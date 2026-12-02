import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio';

export const routes: Routes = [
  {
    path: '',
    title: 'Instituto Gabriel Aresti | Educación con Excelencia',
    data: { descripcion: 'Preescolar, primaria y secundaria en Guadalupe, Nuevo León. Educación con valores y excelencia académica.' },
    component: InicioComponent,
  },
  {
    path: 'nosotros',
    title: 'Nosotros | Instituto Gabriel Aresti',
    data: { descripcion: 'Conoce la historia, la misión, la visión y los niveles educativos del Instituto Gabriel Aresti.' },
    loadComponent: () => import('./pages/nosotros/nosotros').then((m) => m.NosotrosComponent),
  },
  {
    path: 'contacto',
    title: 'Contacto | Instituto Gabriel Aresti',
    data: { descripcion: 'Solicita informes y consulta la ubicación, el horario y los teléfonos del Instituto Gabriel Aresti.' },
    loadComponent: () => import('./pages/contacto/contacto').then((m) => m.ContactoComponent),
  },
  {
    path: 'calendario',
    title: 'Calendario escolar | Instituto Gabriel Aresti',
    data: { descripcion: 'Consulta el calendario escolar del Instituto Gabriel Aresti.' },
    loadComponent: () => import('./pages/calendario/calendario').then((m) => m.CalendarioComponent),
  },
  {
    path: 'admin',
    title: 'Publicación de noticias | Instituto Gabriel Aresti',
    data: { descripcion: 'Información sobre la publicación de noticias institucionales.', noIndex: true },
    loadComponent: () => import('./pages/admin/admin').then((m) => m.AdminComponent),
  },
];
