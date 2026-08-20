import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactoService } from '../services/contacto.service';

@Component({
  imports: [FormsModule],
  selector: 'app-ejercicio7',
  templateUrl: './ejercicio7.html',
  styleUrl: './ejercicio7.css',
})
export class Ejercicio7Component {
  mensaje = '';
  respuesta = '';
  error = '';
  cargando = false;

  constructor(private contactoService: ContactoService) {}

  enviar(): void {
    this.cargando = true;
    this.respuesta = '';
    this.error = '';

    this.contactoService.enviarMensaje(this.mensaje).then((res) => {
      this.respuesta = res;
      this.mensaje = '';
      this.cargando = false;
    }).catch((err) => {
      this.error = err;
      this.cargando = false;
    });
  }
}
