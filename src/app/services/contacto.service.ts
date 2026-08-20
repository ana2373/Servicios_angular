import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ContactoService {
  enviarMensaje(mensaje: string): Promise<string> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (mensaje.trim().length > 0) {
          resolve('Mensaje enviado con éxito');
        } else {
          reject('El mensaje no puede estar vacío');
        }
      }, 2000);
    });
  }
}
