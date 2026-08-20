import { Routes } from '@angular/router';
import { Ejercicio1Component } from './ejercicio1/ejercicio1';
import { Ejercicio2Component } from './ejercicio2/ejercicio2';
import { Ejercicio3Component } from './ejercicio3/ejercicio3';
import { Ejercicio4Component } from './ejercicio4/ejercicio4';
import { Ejercicio5Component } from './ejercicio5/ejercicio5';
import { Ejercicio6Component } from './ejercicio6/ejercicio6';
import { Ejercicio7Component } from './ejercicio7/ejercicio7';

export const routes: Routes = [
  { path: 'ejercicio1', component: Ejercicio1Component },
  { path: 'ejercicio2', component: Ejercicio2Component },
  { path: 'ejercicio3', component: Ejercicio3Component },
  { path: 'ejercicio4', component: Ejercicio4Component },
  { path: 'ejercicio5', component: Ejercicio5Component },
  { path: 'ejercicio6', component: Ejercicio6Component },
  { path: 'ejercicio7', component: Ejercicio7Component },
  { path: '', redirectTo: 'ejercicio1', pathMatch: 'full' },
];
