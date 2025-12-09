import { Component } from '@angular/core';
import { TablaProfesoresComponent } from '../../componentes/tabla-profesores/tabla-profesores';
import { CommonModule } from '@angular/common';
import { Header } from '../../componentes/header/header';

@Component({
  selector: 'app-profesores',
  standalone: true,
  imports: [
    CommonModule,
    TablaProfesoresComponent,
    Header
  ],
  templateUrl: './profesores.html',
  styleUrl: './profesores.css',
})
export class Profesores {

}
