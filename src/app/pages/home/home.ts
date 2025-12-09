import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ImageNavigator } from '../../componentes/nav-images/nav-images';
import { Header } from '../../componentes/header/header';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    // Agrega el componente aquí para que la plantilla lo conozca
    ImageNavigator,
    Header
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
