import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatoAulas } from '../../Modelos/datoAula.model';
import { DataService } from '../../Servicios/dataAulas.service';

@Component({
  selector: 'app-tabla-aulas',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './tabla-aulas.html',
  styleUrl: './tabla-aulas.css',
})
export class TablaAulasComponent implements OnInit{
  datos: DatoAulas[] = [];
  isLoading = true;

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.dataService.getDatos().subscribe({
      next: (data: DatoAulas[]) => {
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
