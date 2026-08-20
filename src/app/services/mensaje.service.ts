import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MensajeService {
  private mensajesPredefinidos: string[] = [
    'Hola, ¿cómo estás?',
    'Buenos días',
    'Gracias por tu mensaje',
    'Nos vemos pronto',
    'Perfecto, entendido',
  ];

  getMensajesPredefinidos(): string[] {
    return this.mensajesPredefinidos;
  }

  enviarMensaje(texto: string): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`Mensaje enviado con éxito: "${texto}"`);
      }, 1500);
    });
  }

  getMensajes(): Observable<string> {
    return new Observable<string>((subscriber) => {
      const mensajes = [
        'Mensaje de Juan: Hola equipo',
        'Mensaje de Pedro: Reunión a las 4pm',
        'Mensaje de Laura: Proyecto terminado',
        'Mensaje de Diego: ¿Alguna novedad?',
        'Mensaje de Sofía: Buenos días a todos',
      ];
      let index = 0;

      const interval = setInterval(() => {
        if (index < mensajes.length) {
          subscriber.next(mensajes[index]);
          index++;
        }
      }, 3000);

      return () => clearInterval(interval);
    });
  }
}
