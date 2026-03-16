import { Livro } from "../model/Livro";

export interface LivroRepository{

    // CRUD de Livros
    procurarPorId(id: number): void;
    cadastrarLivro(livro: Livro): void;
    listarLivros(): void;
    atualizarLivro(livro: Livro): void;
    deletarLivro(id: number): void;

}