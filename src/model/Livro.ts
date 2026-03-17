export abstract class Livro{

    private _id: number;
    private _titulo: string;
    private _preco: number;
    private _autor: string;
    private _tipo: number;
    
    constructor(id: number, titulo: string, preco: number, autor: string, tipo: number){
        this._id = id;
        this._titulo = titulo;
        this._preco = preco;
        this._autor = autor;
        this._tipo = tipo;
    };

    public get id(): number{
    return this._id;
    }

    public set id(valor: number){
    this._id = valor;
    }
     
    public get titulo(): string{
    return this._titulo;
    }

    public set titulo(valor: string){
    this._titulo = valor;
    }

    public get preco(): number{
    return this._preco;
    }

    public set preco(valor: number){
    this._preco = valor;
    }

    public get autor(): string{
    return this._autor;
    }

    public set autor(valor: string){
    this._autor = valor;
    }
    
    public get tipo(): number{
    return this._tipo;
    }

    public set tipo(valor: number){
    this._tipo = valor;
    }

    public visualizar(): void{
        let tipo: string = "";

        switch (this._tipo) {
            case 1:
                tipo = "Livro Fisico";
                break;
            case 2:
                tipo = "Ebook";
                break;
        }
        console.log("\n\n*****************************************************");
        console.log("Dados do Livro:");
        console.log("*****************************************************");
        console.log(`Id do livro: ${this._id}`);
        console.log(`Tipo do livro: ${tipo}`);
        console.log(`Titulo do livro: ${this._titulo}`);
        console.log(`Preco do livro: ${this._preco}`);
        console.log(`Autor do livro: ${this._autor}`);
    }

}