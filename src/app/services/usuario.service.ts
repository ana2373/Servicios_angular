import { Injectable } from '@angular/core';
import { Usuario } from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private usuarios: Usuario[] = [
    { id: 1, nombre: 'Ana García', correo: 'ana@email.com' },
    { id: 2, nombre: 'Carlos López', correo: 'carlos@email.com' },
    { id: 3, nombre: 'María Martínez', correo: 'maria@email.com' },
  ];

  getUsuario(id: number): Promise<Usuario> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const usuario = this.usuarios.find((u) => u.id === id);
        if (usuario) {
          resolve(usuario);
        } else {
          reject('Usuario no encontrado');
        }
      }, 2000);
    });
  }
}
