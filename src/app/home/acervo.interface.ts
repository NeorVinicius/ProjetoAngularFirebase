export interface ILivro {
    isbn: string;
    titulo: string;
    categoria: Icategoria [];
}

export interface Icategoria {
   nome: string;
}