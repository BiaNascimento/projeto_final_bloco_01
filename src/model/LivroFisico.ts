import { Livro } from "./Livro";

export class LivroFisico extends Livro{
    private _frete!: number;
    private _paginas!: number;

    constructor(id: number, titulo: string, preco: number, autor: string, frete: number, paginas: number, tipo: number){
        super(id, titulo,preco, autor, tipo);
        this._frete = frete;
        this._paginas = paginas;
    };

    public get frete(): number{
        return this._frete;
    }

    public set frete(valor: number){
        this._frete = valor;
    }

    public get paginas(): number{
        return this._paginas;
    }

    public set paginas(valor: number){
        this._paginas = valor;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Frete do livro: ${this._frete}`);
        console.log(`Numero de paginas: ${this._paginas}`);
    }

}