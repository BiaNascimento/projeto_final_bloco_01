import { Livro } from "../model/Livro";
import { LivroRepository } from "../repository/LivroRepository";

export class LivroController implements LivroRepository{
    
    
    private listaLivros: Array<Livro> = new Array<Livro>();
    id: number = 0;

    cadastrarLivro(livro: Livro): void {
        this.listaLivros.push(livro);
        console.log(`O livro ${livro.titulo} foi cadastrado com sucesso`);
    }
    listarLivros(): void {
        for(let livro of this.listaLivros){
            livro.visualizar();
        };
    }

    procurarPorId(id: number): void {
        let buscaLivro = this.buscarNoArray(id);

        if(buscaLivro != null){
            buscaLivro.visualizar();
        }else
            console.log(`O livro de id ${id} nao foi encontrado`);
    }

    atualizarLivro(livro: Livro): void {
        let buscaLivro = this.buscarNoArray(livro.id);

        if(buscaLivro != null){
            this.listaLivros[this.listaLivros.indexOf(buscaLivro)] = livro;
            console.log(`O livro ${livro.titulo} foi atualizado com sucesso`);
        }else
            console.log(`O livro de id ${livro.id} nao foi encontrado`);
    }
    deletarLivro(id: number): void {
        try{
        let buscaLivro = this.buscarNoArray(id);

        if(buscaLivro != null){
            this.listaLivros.splice(this.listaLivros.indexOf(buscaLivro),1);
            console.log(`O livro de id ${id} foi deletado com sucesso`)
        }else
            throw new Error("Livro não encontrado");
    }catch(error: any){
        console.log(error.message);
    }
}

    public buscarNoArray(numero: number): Livro | null{
        for(let livro of this.listaLivros){
            if(livro.id === numero)
                return livro;
        }
        return null;
    }

    public gerarId(): number{
        return ++ this.id;
    }

    
    

}