import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatoProfe } from '../../Modelos/datoProfe.model';
import { DataServiceProfe } from '../../Servicios/dataProfe.service';

@Component({
  selector: 'app-tabla-profe',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './tabla-profesores.html',
  styleUrl: './tabla-profesores.css',
})
export class TablaProfesoresComponent implements OnInit{
  datos: DatoProfe[] = [];
  isLoading = true;

  constructor(private dataService: DataServiceProfe) { }

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.dataService.getDatos().subscribe({
      next: (data: DatoProfe[]) => {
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
