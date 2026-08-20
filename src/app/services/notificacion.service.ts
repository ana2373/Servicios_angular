import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NotificacionService {
  getNotificaciones(): Observable<string> {
    return new Observable<string>((subscriber) => {
      const notificaciones = [
        'Nueva actualización disponible',
        'Tu perfil ha sido actualizado',
        'Nuevo mensaje recibido',
        'Recordatorio: reunión a las 3pm',
        'Sistema actualizado correctamente',
      ];
      let index = 0;

      const interval = setInterval(() => {
        if (index < notificaciones.length) {
          subscriber.next(notificaciones[index]);
          index++;
        } else {
          subscriber.complete();
        }
      }, 2000);

      return () => clearInterval(interval);
    });
  }
}
