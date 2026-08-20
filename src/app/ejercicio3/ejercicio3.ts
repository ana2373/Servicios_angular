import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { NotificacionService } from '../services/notificacion.service';

@Component({
  selector: 'app-ejercicio3',
  templateUrl: './ejercicio3.html',
  styleUrl: './ejercicio3.css',
})
export class Ejercicio3Component implements OnInit, OnDestroy {
  notificaciones: string[] = [];
  private sub!: Subscription;

  constructor(private notificacionService: NotificacionService) {}

  ngOnInit(): void {
    this.sub = this.notificacionService.getNotificaciones().subscribe({
      next: (msg) => this.notificaciones.push(msg),
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
