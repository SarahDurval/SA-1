
const express = require("express");
const app = express();
app.use(express.json());
const tarefas = [];


const validarTitulo = (titulo) => {
    return titulo && titulo.trim() !== "";
};


app.post("/tarefas", (req, res) => {
    const { titulo, descricao } = req.body;

    if (!validarTitulo(titulo)) {
        return res.status(400).json({ erro: "Título não pode ser vazio" });
    }

    const novaTarefa = {
        id: tarefas.length + 1,
        titulo: titulo,
        descricao: descricao || "",
        status: "pendente"
    };



    tarefas.push(novaTarefa);

    return res.status(201).json(novaTarefa);
});

app.get("/tarefas", (req, res) => {
    return res.status(200).json(tarefas);
});


app.get("/tarefas/:id", (req, res) => {
    const id = Number(req.params.id);

    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada" });
    }

    return res.status(200).json(tarefa);
});


app.put("/tarefas/:id", (req, res) => {
    const id = Number(req.params.id);
    const { titulo, descricao, status } = req.body;

    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada" });
    }

    if (tarefa.status === "CONCLUIDA") {
        return res.status(400).json({ erro: "Não pode alterar tarefa concluída" });
    }

    if (titulo && !validarTitulo(titulo)) {
        return res.status(400).json({ erro: "Título inválido" });
    }

    if (titulo) tarefa.titulo = titulo;
    if (descricao) tarefa.descricao = descricao;
    if (status) tarefa.status = status;

    return res.status(200).json(tarefa);
});


app.delete("/tarefas/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = tarefas.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: "Tarefa não encontrada" });
    }

    tarefas.splice(index, 1);

    return res.status(204).send();
});


app.patch("/tarefas/:id/concluir", (req, res) => {
    const id = Number(req.params.id);

    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada" });
    }

    if (tarefa.status === "CONCLUIDA") {
        return res.status(400).json({ erro: "Tarefa já concluída" });
    }

    tarefa.status = "CONCLUIDA";

    return res.status(200).json(tarefa);
});

// Rodar servidor
const PORT = 3000;

app.listen(3000, function () {
    console.log("Servidor rodando na porta http://localhost:3000")
})