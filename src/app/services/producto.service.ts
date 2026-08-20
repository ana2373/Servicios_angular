import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Laptop', precio: 2500000 },
    { id: 2, nombre: 'Mouse', precio: 45000 },
    { id: 3, nombre: 'Teclado', precio: 120000 },
    { id: 4, nombre: 'Monitor', precio: 800000 },
  ];

  getProductos(): Observable<Producto[]> {
    return of(this.productos);
  }
}
