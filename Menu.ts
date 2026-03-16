import readlinesync = require("readline-sync");
import { LivroController } from "./src/controller/LivroController";
import { LivroFisico } from "./src/model/LivroFisico";
import { Ebook } from "./src/model/Ebook";
import { colors } from "./src/util/Colors";


export function main(){

    let livros: LivroController = new LivroController();

    let opcao, id, preco, tipo, frete, paginas: number;
    let titulo, autor, arquivo: string;
    const tipoLivro = ["Fisico", "Ebook"];
    
    while (true){
        console.log(colors.fg.magenta,"                                                     ");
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
        "                                                     ", colors.reset,);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
        console.log( colors.fg.greenstrong,
        "\nEncerrando o programa...",
      );
      console.log(colors.reset, "");
      process.exit(0);
    }

      switch(opcao){
        case 1:

          console.log("Digite o titulo do livro: ")
          titulo = readlinesync.question("");

          console.log("Digite o autor do livro: ")
          autor = readlinesync.question("");

          console.log("Digite o preco: ")
          preco = readlinesync.questionFloat("");

          console.log("Digite o tipo de Livro: ")
          tipo = readlinesync.keyInSelect(tipoLivro,"",{cancel: false}) + 1;

          switch(tipo){
            case 1:
              console.log("Digite o valor do frete (R$): ");
              frete = readlinesync.questionFloat("");
              console.log("Digite a quantidade de paginas: ");
              paginas = readlinesync.questionFloat("");
              livros.cadastrarLivro(
                new LivroFisico(
                  livros.gerarId(),
                  titulo,
                  preco,
                  autor,
                  frete,
                  paginas,
                  tipo,
                ),
              );
              break;
            case 2:
              console.log("Digite a extensao do arquivo ");
              arquivo = readlinesync.question("");
              console.log("Digite a quantidade de paginas: ");
              paginas = readlinesync.questionFloat("");
              livros.cadastrarLivro(
                new Ebook(
                  livros.gerarId(),
                  titulo,
                  preco,
                  autor,
                  arquivo,
                  paginas,
                  tipo,
                ),
              );
          }


          keyPress();

          break;

          case 2:
            console.log("Livros cadastrados: ");
            livros.listarLivros();
            keyPress();
            break;

          case 3:
            console.log("Busca de livro por id");
            console.log("Digite o id do livro: ")
            id = readlinesync.questionInt("");
            livros.procurarPorId(id);
            keyPress();
            break;
          
          case 4:
            console.log("Atualizar informacoes do livro");

            console.log("Digite o id do livro: ")
            id = readlinesync.questionInt("");

            let livro = livros.buscarNoArray(id);

            if(livro != null){

              console.log("Digite o titulo do livro: ")
              titulo = readlinesync.question("");

              console.log("Digite o autor do livro: ")
              autor = readlinesync.question("");

             console.log("Digite o preco: ")
             preco = readlinesync.questionFloat("");
             
             console.log("Digite a quantidade de paginas: ");
             paginas = readlinesync.questionFloat("");

             tipo = livro.tipo;

             switch(tipo){
              case 1:
                console.log("Digite o valor do frete (R$): ");
                frete = readlinesync.questionFloat("");
                livros.atualizarLivro(new LivroFisico(id,titulo, preco, autor, frete, paginas,tipo));
                break;

              case 2:
                console.log("Digite a extensao do arquivo: ");
                arquivo = readlinesync.question("");
                livros.atualizarLivro(new Ebook(id, titulo, preco, autor, arquivo, paginas, tipo));
                break;
             }

             
            }else
              console.log(colors.fg.red,`O livro de id ${id} nao foi encontrado`, colors.reset);
            keyPress();
            break;

          case 5: 
            console.log("Apagar livro");

            console.log("Digite o id do livro: ");
            id = readlinesync.questionInt("");
            livros.deletarLivro(id);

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