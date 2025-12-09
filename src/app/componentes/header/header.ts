import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterModule, // Necesario para que [routerLink] funcione en el template
    CommonModule
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  // Aquí puedes agregar lógica si fuera necesario, pero para un header simple, no hace falta.
}