import { Component } from '@angular/core';
import { MensajeService } from '../services/mensaje.service';

@Component({
  selector: 'app-ejercicio5',
  templateUrl: './ejercicio5.html',
  styleUrl: './ejercicio5.css',
})
export class Ejercicio5Component {
  mensajesPredefinidos: string[];
  respuesta = '';
  cargando = false;

  constructor(private mensajeService: MensajeService) {
    this.mensajesPredefinidos = this.mensajeService.getMensajesPredefinidos();
  }

  enviar(texto: string): void {
    this.cargando = true;
    this.respuesta = '';

    this.mensajeService.enviarMensaje(texto).then((res) => {
      this.respuesta = res;
      this.cargando = false;
    });
  }
}
