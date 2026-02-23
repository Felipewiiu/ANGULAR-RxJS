import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { Item, LivrosResultados } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class LivroService {

  private readonly API = 'https://www.googleapis.com/books/v1/volumes'

  constructor(private http: HttpClient ) {

  }

  buscar(valorDigitado : string) : Observable<Item[]>{
    const params = new HttpParams().append('q', valorDigitado)

    // importante informar os tipos de dados retornados
    return this.http.get<LivrosResultados>(this.API, {params})
    .pipe(
      // tap é apenas para debug
      // tap(retornoApi => console.log('Fluxo do tap', retornoApi)),
      map(resultado => resultado.items),
      // tap(resultado => console.log('Fluxo apos o map', resultado))
    )
  }
}
