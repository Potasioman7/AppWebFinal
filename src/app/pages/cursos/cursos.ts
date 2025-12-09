import { Component } from '@angular/core';
import { TablaCursosComponent } from '../../componentes/tabla-cursos/tabla-cursos';
import { Header } from '../../componentes/header/header';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [
    TablaCursosComponent,
    Header
  ],
  templateUrl: './cursos.html',
  styleUrl: './cursos.css',
})
export class Cursos {

}
