import { Component, OnInit, OnDestroy } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { ProductoService } from '../services/producto.service';
import { Producto } from '../models/producto.model';

@Component({
  imports: [DecimalPipe],
  selector: 'app-ejercicio2',
  templateUrl: './ejercicio2.html',
  styleUrl: './ejercicio2.css',
})
export class Ejercicio2Component implements OnInit, OnDestroy {
  productos: Producto[] = [];
  private sub!: Subscription;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.sub = this.productoService.getProductos().subscribe({
      next: (productos) => (this.productos = productos),
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
