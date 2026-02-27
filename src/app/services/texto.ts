import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TextoService {

  obtenerTextos(): Observable<string[]> {
    return of(['Hola', '¿Cómo estás?', 'Bienvenido', 'Angular']);
  }
}