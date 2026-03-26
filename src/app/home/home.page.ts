import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { ILivro } from './acervo.interface';
import { Produto } from './produtos.interface';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  livros: ILivro [] = [
    {
   isbn: "1",
    titulo: "Um nada",
    categoria: [
      { nome: "Ação" },
      { nome: "Cientifico" },
      { nome: "Terror" }
    ]
  },
  {
    isbn: "2",
    titulo: "Horizonte Perdido",
    categoria: [
      { nome: "Aventura" },
      { nome: "Drama" }
    ]
  },
  {
    isbn: "3",
    titulo: "Código Sombrio",
    categoria: [
      { nome: "Tecnologia" },
      { nome: "Suspense" }
    ]
  },
  {
    isbn: "4",
    titulo: "Noite Eterna",
    categoria: [
      { nome: "Terror" },
      { nome: "Mistério" }
    ]
  },
  {
    isbn: "5",
    titulo: "Coração de Ferro",
    categoria: [
      { nome: "Ação" },
      { nome: "Ficção" }
    ]
  },
  {
    isbn: "6",
    titulo: "Planeta Azul",
    categoria: [
      { nome: "Cientifico" },
      { nome: "Natureza" }
    ]
  },
  {
    isbn: "7",
    titulo: "O Último Guardião",
    categoria: [
      { nome: "Fantasia" },
      { nome: "Aventura" }
    ]
  },
  {
    isbn: "8",
    titulo: "Ventos do Norte",
    categoria: [
      { nome: "Drama" },
      { nome: "Histórico" }
    ]
  },
  {
    isbn: "9",
    titulo: "Sombras da Cidade",
    categoria: [
      { nome: "Suspense" },
      { nome: "Policial" }
    ]
  },
  {
    isbn: "10",
    titulo: "Além do Tempo",
    categoria: [
      { nome: "Ficção" },
      { nome: "Romance" }
    ]
  },
  {
    isbn: "11",
    titulo: "Eco do Silêncio",
    categoria: [
      { nome: "Drama" },
      { nome: "Mistério" }
    ]
  },
  {
    isbn: "12",
    titulo: "Chamas do Destino",
    categoria: [
      { nome: "Ação" },
      { nome: "Fantasia" }
    ]
  },
  {
    isbn: "13",
    titulo: "Mente Artificial",
    categoria: [
      { nome: "Cientifico" },
      { nome: "Tecnologia" }
    ]
  },
  {
    isbn: "14",
    titulo: "Mar de Lembranças",
    categoria: [
      { nome: "Romance" },
      { nome: "Drama" }
    ]
  },
  {
    isbn: "15",
    titulo: "A Última Fronteira",
    categoria: [
      { nome: "Ficção" },
      { nome: "Aventura" }
    ]
  },
  {
    isbn: "16",
    titulo: "Labirinto Mental",
    categoria: [
      { nome: "Suspense" },
      { nome: "Psicológico" }
    ]
  },
  {
    isbn: "17",
    titulo: "Relíquias Perdidas",
    categoria: [
      { nome: "Aventura" },
      { nome: "Histórico" }
    ]
  },
  {
    isbn: "18",
    titulo: "No Limite",
    categoria: [
      { nome: "Ação" },
      { nome: "Drama" }
    ]
  },
  {
    isbn: "19",
    titulo: "Universo Oculto",
    categoria: [
      { nome: "Cientifico" },
      { nome: "Ficção" }
    ]
  },
  {
    isbn: "20",
    titulo: "Segredos Antigos",
    categoria: [
      { nome: "Mistério" },
      { nome: "Histórico" }
    ]
  }
  ];

  produtos: Produto [] = [
    {
      id: "1",
      nome: "Desinfetante",
      tipo: "Limpeza"
    }
  ]
}
