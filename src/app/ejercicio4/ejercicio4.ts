import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { MensajeService } from '../services/mensaje.service';

@Component({
  selector: 'app-ejercicio4',
  templateUrl: './ejercicio4.html',
  styleUrl: './ejercicio4.css',
})
export class Ejercicio4Component implements OnInit, OnDestroy {
  mensajes: string[] = [];
  private sub!: Subscription;

  constructor(private mensajeService: MensajeService) {}

  ngOnInit(): void {
    this.sub = this.mensajeService.getMensajes().subscribe({
      next: (msg) => this.mensajes.push(msg),
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
