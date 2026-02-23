# 📘 Guia Didático -- Recursos Fundamentais do Angular

Este documento explica de forma clara e prática alguns dos principais
recursos utilizados no Angular, especialmente voltados para aplicações
que utilizam **Reactive Forms** e **RxJS**.

------------------------------------------------------------------------

# 📂 Estrutura do Projeto

A organização do projeto segue a separação de responsabilidades:

    src/
     ├── componentes/
     ├── views/
     ├── services/
     ├── models/
     └── pipes/

## 📁 componentes

Contém componentes **visuais e reutilizáveis**, normalmente sem regra de
negócio complexa.

Exemplos: - Card de livro - Botão customizado - Header - Footer

Esses componentes recebem dados via `@Input()` e emitem eventos via
`@Output()`.

------------------------------------------------------------------------

## 📁 views

Contém componentes que representam **páginas da aplicação**.

Esses componentes: - Possuem regras de negócio - Chamam serviços -
Trabalham com formulários - Manipulam Observables

Exemplo: - Página de busca de livros - Página de detalhes

------------------------------------------------------------------------

# 🔄 Observables

## 📌 O que são?

Observables são estruturas do **RxJS** usadas para trabalhar com
**fluxos assíncronos de dados**.

Eles são muito usados no Angular para: - Requisições HTTP - Eventos de
formulário - Eventos do usuário - WebSockets

------------------------------------------------------------------------

## 🧠 Como funciona?

Um Observable:

1.  Pode emitir múltiplos valores
2.  Pode emitir erro
3.  Pode ser finalizado

Exemplo simples:

``` ts
import { Observable } from 'rxjs';

const observable = new Observable(observer => {
  observer.next('Primeiro valor');
  observer.next('Segundo valor');
  observer.complete();
});
```

------------------------------------------------------------------------

# 🚰 Operadores do RxJS

Operadores são funções usadas dentro do `.pipe()` para transformar ou
controlar o fluxo de dados.

Exemplo:

``` ts
observable.pipe(
  operador1(),
  operador2(),
  operador3()
)
```

------------------------------------------------------------------------

# 🔗 Pipe

## 📌 O que é?

O método `.pipe()` serve para **encadear operadores do RxJS**.

Ele permite transformar, filtrar ou modificar os dados antes que eles
sejam consumidos.

------------------------------------------------------------------------

# 👀 tap

## 📌 Para que serve?

O `tap()` é usado para executar efeitos colaterais sem modificar os
dados.

Ele é muito usado para: - Debug - Logs - Mostrar loading

Exemplo:

``` ts
tap(() => console.log('Requisição ao servidor'))
```

⚠️ O `tap()` NÃO altera o valor do Observable.

------------------------------------------------------------------------

# 🔁 switchMap

## 📌 O que é?

O `switchMap()` é usado quando precisamos:

-   Cancelar requisições anteriores
-   Trabalhar com requisições HTTP baseadas em outro Observable

Ele é muito usado em campos de busca.

------------------------------------------------------------------------

## 📌 Exemplo prático

``` ts
livrosEncontrados$ = this.campoBusca.valueChanges.pipe(
  debounceTime(300),
  filter(valorDigitado => valorDigitado?.length >= 3),
  tap(() => console.log('Requisição ao servidor')),
  switchMap(valorDigitado =>
    this.service.buscar(valorDigitado).pipe(
      map(items => this.livroResultadosParaLivros(items))
    )
  )
);
```

------------------------------------------------------------------------

# ⏳ debounceTime

Espera um tempo antes de emitir o valor.

Muito usado para evitar múltiplas requisições enquanto o usuário está
digitando.

``` ts
debounceTime(300)
```

------------------------------------------------------------------------

# 🔎 filter

Permite que apenas valores que satisfaçam uma condição passem adiante.

``` ts
filter(valor => valor.length >= 3)
```

------------------------------------------------------------------------

# 🔄 map

Transforma os dados emitidos.

``` ts
map(items => this.livroResultadosParaLivros(items))
```

------------------------------------------------------------------------

# 📥 O que é FormControl?

`FormControl` faz parte do módulo de **Reactive Forms**.

Ele representa o controle de um campo de formulário.

## 📌 Exemplo

``` ts
campoBusca = new FormControl('');
```

Escutando mudanças:

``` ts
this.campoBusca.valueChanges.subscribe(valor => {
  console.log(valor);
});
```

------------------------------------------------------------------------

# 🔄 Async Pipe

O `async` pipe permite que você use Observables diretamente no HTML sem
precisar fazer `subscribe()` manual.

## ❌ Sem async

``` ts
this.livrosEncontrados$.subscribe(dados => {
  this.livros = dados;
});
```

## ✅ Com async

``` html
<div class="container-card" *ngIf="livrosEncontrados$ | async as listaLivros, else telaInicial">
  <div *ngFor="let livro of listaLivros">
    <app-livro [livro]="livro"></app-livro>
  </div>
</div>
```

Vantagens: - Evita memory leak - Cancela subscription automaticamente -
Código mais limpo

------------------------------------------------------------------------

# 🛠 Como Criar Pipes Customizados

``` bash
ng g pipe pipes/autoria
```

## 📌 Exemplo

``` ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'autoria'
})
export class AutoriaPipe implements PipeTransform {

  transform(autores: string[]): string {
    return autores.join(', ');
  }

}
```

Uso:

``` html
{{ livro.autores | autoria }}
```

------------------------------------------------------------------------

# 🎯 Boas Práticas

✔️ Usar `async pipe` no template\
✔️ Evitar `subscribe()` manual quando possível\
✔️ Usar `switchMap` para buscas\
✔️ Separar responsabilidade entre views e componentes\
✔️ Criar pipes customizados para transformações visuais

------------------------------------------------------------------------

# 🧠 Conclusão

Este projeto utiliza:

-   Reactive Forms
-   Observables
-   RxJS
-   Async Pipe
-   Arquitetura organizada

Esses conceitos são fundamentais para construir aplicações Angular
performáticas, reativas e escaláveis.
