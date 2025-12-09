import { Component } from '@angular/core';
import { TablaAulasComponent } from '../../componentes/tabla-aulas/tabla-aulas';
import { Header } from '../../componentes/header/header';

@Component({
  selector: 'app-aulas',
  standalone: true,
  imports: [
    TablaAulasComponent,
    Header
  ],
  templateUrl: './aulas.html',
  styleUrl: './aulas.css',
})
export class Aulas {

}
