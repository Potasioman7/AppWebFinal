import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DatoAulas } from '../Modelos/datoAula.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'http://localhost:4000/api/datos'; // <--- ¡Cámbialo!

  constructor(private http: HttpClient) { }

  getDatos(): Observable<DatoAulas[]> {
    return this.http.get<DatoAulas[]>(this.apiUrl);
  }
}
