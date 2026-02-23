import { VolumeInfo, Livro } from './../../models/interfaces';
import { Component, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subscription, switchMap, map, filter,tap, debounceTime, catchError, throwError } from 'rxjs';
import { LivroService } from 'src/app/service/livro.service';

const PAUSA = 3000

@Component({
  selector: 'app-lista-livros',
  templateUrl: './lista-livros.component.html',
  styleUrls: ['./lista-livros.component.css'],
})
export class ListaLivrosComponent implements OnDestroy {
  campoBusca = new FormControl()

  listaLivros: Livro[];
  subscription: Subscription;
  livro: Livro;
  mensagemError : string = '';


  constructor(private service: LivroService) {}

  livroResultadosParaLivros(item) : Livro[] {
    const livros: Livro[] = [];

    item.forEach((item) => {
      livros.push(
        (this.livro = {
          title: item.volumeInfo?.title,
          authors: item.volumeInfo?.authors,
          publisher: item.volumeInfo?.publisher,
          publishedDate: item.volumeInfo?.publishedDate,
          description: item.volumeInfo?.description,

          thumbnail: item.volumeInfo?.imageLinks?.thumbnail,
        }),
      );
    });

    return livros;
  }

  ngOnDestroy(): void {
    // Para limpar a memória  quando não precisar mas da inscrição
    this.subscription.unsubscribe();
  }

  //Quando uma variável apresentar um observable usamos por convenção o $ no final do nome
  //ValueChange retorna um observable
 livrosEncontrados$ = this.campoBusca.valueChanges.pipe(
  debounceTime(PAUSA),
  filter(valordigitado => valordigitado?.length >=3),
  tap(() => console.log('Requisição ao servidor')),
  switchMap(valorDigitado =>
    this.service.buscar(valorDigitado).pipe(
      map(items => this.livroResultadosParaLivros(items))
    )
  ),
  catchError(error => {
    console.log(error)
    return throwError(() => new Error(this.mensagemError = 'Ops ocorreu um erro. Recarregue a página.'));
  }
  )
);



}
