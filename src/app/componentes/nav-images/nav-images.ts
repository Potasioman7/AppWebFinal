import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ImageNavigator',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './nav-images.html',
  styleUrl: './nav-images.css',
})

export class ImageNavigator implements OnInit {

  // Definimos un array de objetos para manejar los datos de las imágenes
  public images = [
    {
      url: '/assets/Curso.jpg', // Ruta a tu primera imagen (debes agregarla a 'src/assets')
      alt: 'Cursos',
      route: '/Cursos' // La ruta de Angular a la que quieres navegar
    },
    {
      url: '/assets/Profesor.jpg', // Ruta a tu segunda imagen
      alt: 'Profesores',
      route: '/Profesores'
    },
    {
      url: '/assets/Salon.jpg', // Ruta a tu tercera imagen
      alt: 'Salones',
      route: '/Aulas'
    }
  ];

  ngOnInit(): void {
  }
}
