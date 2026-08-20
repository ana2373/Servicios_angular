import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../services/usuario.service';
import { Usuario } from '../models/usuario.model';

@Component({
  imports: [FormsModule],
  selector: 'app-ejercicio6',
  templateUrl: './ejercicio6.html',
  styleUrl: './ejercicio6.css',
})
export class Ejercicio6Component {
  usuarioId = 0;
  usuario: Usuario | null = null;
  cargando = false;
  error = '';

  constructor(private usuarioService: UsuarioService) {}

  buscar(): void {
    if (this.usuarioId <= 0) {
      this.error = 'Ingrese un ID válido';
      this.usuario = null;
      return;
    }

    this.cargando = true;
    this.error = '';
    this.usuario = null;

    this.usuarioService.getUsuario(this.usuarioId).then((u) => {
      this.usuario = u;
      this.cargando = false;
    }).catch((err) => {
      this.error = err;
      this.cargando = false;
    });
  }
}
