import { read } from "node:fs";
import readlinesync = require("readline-sync");

export function main(){

    let opcao, id, preco: number;
    let titulo, autor, genero: string;
    const tipoLivro = ["Fisico", "Ebook"];
    
    while (true){
        console.log("                                                     ");
        console.log("                ETOMO - Ecommerce de Livros          ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar livro                          ");
        console.log("            2 - Listar livros                        ");
        console.log("            3 - Buscar livro por id                  ");
        console.log("            4 - Atualizar dados de livro             ");
        console.log("            5 - Apagar livro                         ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log(
        "                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
        console.log(
        "\nEncerrando o programa...",
      );
      process.exit(0);
    }

      switch(opcao){
        case 1:
          console.log("Digite o id do livro: ")
          id = readlinesync.questionInt("");

          console.log("Digite o titulo do livro: ")
          titulo = readlinesync.question("");

          console.log("Digite o autor do livro: ")
          autor = readlinesync.question("");

          console.log("Digite o preco: ")
          preco = readlinesync.questionFloat("");

          console.log("Digite o genero do livro: ")
          genero = readlinesync.question("");

          keyPress();

          break;

          case 2:
            console.log("Listar todos os livros");
            keyPress();
            break;

          case 3:
            console.log("Buscar livro por id");
            keyPress();
            break;
          
          case 4:
            console.log("Atualizar informacoes do livro");
            keyPress();
            break;

          case 5: 
            console.log("Apagar livro");
            keyPress();
            break;
      }

    }

    function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

}

main();