import { Component } from '@angular/core';
import { UsuarioService } from '../services/usuario.service';
import { Usuario } from '../models/usuario.model';

@Component({
  selector: 'app-ejercicio1',
  templateUrl: './ejercicio1.html',
  styleUrl: './ejercicio1.css',
})
export class Ejercicio1Component {
  usuario: Usuario | null = null;
  cargando = false;
  error = '';

  constructor(private usuarioService: UsuarioService) {}

  buscarUsuario(id: number): void {
    this.cargando = true;
    this.error = '';
    this.usuario = null;

    this.usuarioService.getUsuario(id).then((usuario) => {
      this.usuario = usuario;
      this.cargando = false;
    }).catch((err) => {
      this.error = err;
      this.cargando = false;
    });
  }
}
