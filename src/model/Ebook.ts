import { Livro } from "./Livro";

export class Ebook extends Livro{
    private _arquivo!: string;
    private _paginas!: number;

    constructor(id: number, titulo: string, preco: number, autor: string, arquivo: string, paginas: number, tipo: number){
        super(id, titulo,preco, autor, tipo);
        this._arquivo = arquivo;
        this._paginas = paginas;
    };

    public get arquivo(): string{
        return this._arquivo;
    }

    public set arquivo(valor: string){
        this._arquivo = valor;
    }

    public get paginas(): number{
        return this._paginas;
    }

    public set paginas(valor: number){
        this._paginas = valor;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Extensao do arquivo: ${this._arquivo}`);
        console.log(`Numero de paginas: ${this._paginas}`);
    }

}