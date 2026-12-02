import { Component } from '@angular/core';
import { hojaNoticias } from '../inicio/fuente-noticias';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
})
export class AdminComponent {
  readonly hojaNoticias = hojaNoticias;
}
