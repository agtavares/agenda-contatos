# Agenda de Contatos

## Projeto Integrador V-A — PUC Goiás

Curso: Análise e Desenvolvimento de Sistemas  
Ano: 2026

## 1. Objetivo

Desenvolver um aplicativo móvel para gerenciamento de contatos, permitindo cadastrar, consultar, atualizar e excluir informações de maneira simples, utilizando um banco de dados local.

## 2. Tecnologias utilizadas

- React Native — desenvolvimento da interface móvel.
- JavaScript — linguagem de programação.
- Expo SDK 58 — ambiente de desenvolvimento e execução.
- Expo Go — execução e testes no dispositivo móvel.
- SQLite — armazenamento local dos dados.
- Expo SQLite — integração entre o aplicativo e o banco de dados.
- Node.js — ambiente de execução das ferramentas de desenvolvimento.
- Visual Studio Code — editor de código-fonte.
- Git e GitHub — controle de versões e publicação dos fontes.

## 3. Funcionalidades

- Cadastro de contatos.
- Listagem em ordem alfabética.
- Visualização dos detalhes.
- Edição de contatos.
- Exclusão mediante confirmação.
- Validação de campos obrigatórios.
- Persistência local das informações.

## 4. Arquitetura

O aplicativo utiliza uma arquitetura simplificada, separando a interface do usuário das operações de acesso ao banco de dados.

- App.js: interface, navegação, estados e regras de interação.
- database.js: criação do banco e operações CRUD.
- agenda.db: armazenamento local SQLite.

## 5. Banco de dados

Banco: agenda.db

Tabela: contatos

| Campo | Tipo | Restrição |
|---|---|---|
| id | INTEGER | Chave primária autoincrementável |
| nome | TEXT | Obrigatório |
| telefone | TEXT | Obrigatório |
| email | TEXT | Obrigatório |

O banco de dados é criado automaticamente durante a execução do aplicativo.

## 6. Operações CRUD

| Operação | Funcionalidade | SQL |
|---|---|---|
| Create | Cadastrar contato | INSERT |
| Read | Consultar contatos | SELECT |
| Update | Editar contato | UPDATE |
| Delete | Excluir contato | DELETE |

## 7. Metodologia de desenvolvimento

O desenvolvimento foi organizado de forma iterativa e incremental, seguindo práticas da metodologia ágil Extreme Programming (XP).

As etapas realizadas foram:

1. Configuração do ambiente de desenvolvimento.
2. Implementação da interface inicial.
3. Desenvolvimento do cadastro e da listagem.
4. Implementação da consulta, edição e exclusão.
5. Integração com o banco de dados SQLite.
6. Testes funcionais e de persistência.
7. Controle de versões e publicação dos fontes.

## 8. Instalação e execução

Pré-requisitos:

- Node.js compatível com o Expo SDK utilizado.
- Git.
- Expo Go instalado no dispositivo móvel.

Clonar o repositório:

    git clone https://github.com/agtavares/agenda-contatos.git

Acessar a pasta do projeto:

    cd agenda-contatos

Instalar as dependências:

    npm ci

Iniciar o Expo:

    npx expo start

Escanear o QR Code utilizando o dispositivo móvel.

No Windows, caso exista restrição de execução de scripts PowerShell, utilizar:

    npm.cmd ci
    npx.cmd expo start

## 9. Testes realizados

Foram realizadas 33 verificações manuais durante as etapas de desenvolvimento, incluindo:

- Navegação entre telas.
- Cadastro e listagem.
- Validação de campos obrigatórios.
- Consulta de detalhes.
- Atualização de informações.
- Cancelamento e confirmação de exclusão.
- Persistência após fechamento e reabertura do aplicativo.

As verificações realizadas no dispositivo de teste foram concluídas com sucesso.

## 10. Considerações finais

O aplicativo apresenta uma solução móvel simplificada para organização de contatos, utilizando armazenamento local e operações CRUD completas, sem necessidade de servidor externo para persistência dos dados.

## 11. Repositório

https://github.com/agtavares/agenda-contatos

Projeto desenvolvido para fins acadêmicos.