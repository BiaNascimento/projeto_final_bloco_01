import { Livro } from "../model/Livro";

export interface LivroRepository{

    cadastrarLivro(livro: Livro): void;
    listarLivros(): void;
    atualizarLivro(livro: Livro): void;
    deletarLivro(id: number): void;

}