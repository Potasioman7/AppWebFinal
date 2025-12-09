import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DatoProfe } from '../Modelos/datoProfe.model';

@Injectable({
  providedIn: 'root'
})
export class DataServiceProfe {
  private apiUrl = 'http://localhost:4000/api/datoMaestro'; // <--- ¡Cámbialo!

  constructor(private http: HttpClient) { }

  getDatos(): Observable<DatoProfe[]> {
    return this.http.get<DatoProfe[]>(this.apiUrl);
  }
}