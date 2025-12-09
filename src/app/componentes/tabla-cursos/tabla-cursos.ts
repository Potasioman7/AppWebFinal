import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatoCurso } from '../../Modelos/datoCurso.model';
import { DataServiceCurso } from '../../Servicios/datoCurso.service';

@Component({
  selector: 'app-tabla-cursos',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './tabla-cursos.html',
  styleUrl: './tabla-cursos.css',
})
export class TablaCursosComponent implements OnInit{
  datos: DatoCurso[] = [];
  isLoading = true;

  constructor(private dataService: DataServiceCurso) { }

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.dataService.getDatos().subscribe({
      next: (data: DatoCurso[]) => {
        this.datos = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error al obtener datos:', err);
        this.isLoading = false;
        // Manejo de error, ej: this.datos = [];
      }
    });
  }
}
