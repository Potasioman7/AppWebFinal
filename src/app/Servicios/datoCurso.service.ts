import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DatoCurso } from '../Modelos/datoCurso.model';

@Injectable({
  providedIn: 'root'
})
export class DataServiceCurso {
  private apiUrl = 'http://localhost:4000/api/datoCurso'; // <--- ¡Cámbialo!

  constructor(private http: HttpClient) { }

  getDatos(): Observable<DatoCurso[]> {
    return this.http.get<DatoCurso[]>(this.apiUrl);
  }
}