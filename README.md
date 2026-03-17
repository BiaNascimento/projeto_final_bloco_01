# 📚 ETOMO - Ecommerce de Livros

Projeto final do Bloco 01 desenvolvido como parte do curso de desenvolvimento back-end. A aplicação simula um sistema de gerenciamento de uma livraria virtual via terminal, com suporte a livros físicos e ebooks.

## 🛠️ Tecnologias Utilizadas

- [TypeScript](https://www.typescriptlang.org/)
- [Node.js](https://nodejs.org/)
- [readline-sync](https://www.npmjs.com/package/readline-sync) — leitura de inputs no terminal

## 📁 Estrutura do Projeto

```
projeto_final_bloco_01/
├── src/
│   ├── model/
│   │   ├── Livro.ts          # Classe abstrata base para livros
│   │   └── LivroFisico.ts    # Classe que representa um livro físico
│   └── repository/
│       └── LivroRepository.ts  # Interface com as operações de CRUD
├── Menu.ts                   # Ponto de entrada da aplicação (menu interativo)
├── tsconfig.json
├── package.json
└── .gitignore
```

## 🧩 Arquitetura

O projeto aplica conceitos de **Programação Orientada a Objetos (POO)**:

- **`Livro`** — classe abstrata com os atributos comuns a todos os tipos de livro (`id`, `titulo`, `preco`, `autor`, `tipo`)
- **`LivroFisico`** — herda de `Livro` e adiciona os atributos `frete` e `paginas`
- **`LivroRepository`** — interface que define o contrato das operações CRUD: `cadastrarLivro`, `listarLivros`, `atualizarLivro` e `deletarLivro`

## ⚙️ Como Executar

### Pré-requisitos

- Node.js instalado
- npm instalado

### Instalação

```bash
# Clone o repositório
git clone https://github.com/BiaNascimento/projeto_final_bloco_01.git

# Acesse a pasta do projeto
cd projeto_final_bloco_01

# Instale as dependências
npm install
```

### Executando a aplicação

```bash
npx ts-node Menu.ts
```

## 📋 Funcionalidades

O menu interativo no terminal oferece as seguintes opções:

| Opção | Descrição |
|-------|-----------|
| 1 | Criar um novo livro |
| 2 | Listar todos os livros |
| 3 | Buscar livro por ID |
| 4 | Atualizar dados de um livro |
| 5 | Apagar um livro |
| 6 | Sair da aplicação |

## 👩‍💻 Autora

Feito por [Bianca Nascimento](https://github.com/BiaNascimento)
