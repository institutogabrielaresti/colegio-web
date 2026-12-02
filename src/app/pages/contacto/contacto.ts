import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contacto.html',
  styleUrls: ['./contacto.css']
})
export class ContactoComponent {
  private readonly vista = inject(ChangeDetectorRef);

  nombre = '';
  email = '';
  telefono = '';
  nivel = '';
  mensaje = '';

  enviando = false;
  enviado = false;

  errorEnvio = false;

  enviarFormulario(formulario: NgForm) {
    if (formulario.invalid || this.enviando || !this.nombre.trim() || !this.mensaje.trim()) return;
    this.enviado = false;
    this.errorEnvio = false;

    this.enviando = true;

    const templateParams = {
      from_name: this.nombre.trim(),
      from_email: this.email,
      telefono: this.telefono,
      nivel: this.nivel,
      message: this.mensaje.trim()
    };

    emailjs.send(
      'service_7d4l4nr', // Servicio institucional
      'template_mxwz0mf',  // reemplazar
      templateParams,
      'Ig44OmmF4MhDJQc2h'    // reemplazar
    )
    .then(() => {

      this.enviando = false;
      this.enviado = true;

      formulario.resetForm({ nombre: '', email: '', telefono: '', nivel: '', mensaje: '' });
      this.vista.markForCheck();

    })
    .catch(() => {


      this.enviando = false;

      this.errorEnvio = true;
      this.vista.markForCheck();

    });

  }

}
