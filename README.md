# API SenaiFlix - Node.Js + Express
Desenvolver uma API REST com Node.js e Express para gerenciar tarefas (CRUD), utilizando
armazenamento em memória, aplicando regras de negócio e retornando os status HTTP
corretos.
 
## Pré-Requisitos
- Node.js instalado
 
## Como rodar
```bash
npm i 
```
 
### Iniciar o servidor
```bash
node index.js
```
 
### Acessar
Abra o navegador em: `http://localhost:3000`
 
## Endpoints
 
### Tarefas
 
| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET |  |Lista todos os filmes |
| GET | | Retorna uma tarefa pelo ID |
| POST |  | Cria uma nova tarefa |
| Delete | 	 | Remove uma tarefa pelo ID |
 
 

##  possuem as seguintes propriedades:
 const novaTarefa = {
        id: tarefas.length + 1,
        titulo: titulo, 
        descricao: descricao || "",
        status: "pendente"
    };
 
## Tecnologias
- Node.js
- Express
 
 

 
