# Lista de Tarefas (material de estudo da recuperação final 2026)

Aplicativo de tarefas construído com a mesma arquitetura do Diário de Estudos:
Expo Router, camadas `telas` / `services` / `types`, Firebase Auth e Cloud Firestore.
Estude a organização do código: a recuperação é baseada nele.

## Como rodar

```bash
cd app-tarefas
npm install
npx expo start
```

Usa o mesmo projeto Firebase do diário, com as coleções `listas` e `tarefas`.

## Modelo de dados

```text
usuarios/{uid}      nome, email, dataNascimento   (id = uid do Firebase Auth)
listas/{id}         nome, corDestaque?, usuarioId
tarefas/{id}        titulo, listaId, concluida
```

Uma tarefa pertence a uma lista, e a lista pertence a um usuário: a posse da tarefa é **indireta**.

## Telas e rotas

| Rota | Tela | O que faz |
|---|---|---|
| `/` | `TelaLogin` | login com Firebase Auth |
| `/cadastro` | `TelaCadastro` | cria a conta no Auth e o perfil em `usuarios` |
| `/inicio` | `TelaInicio` | listas do usuário |
| `/nova-lista` | `TelaNovaLista` | criar, editar e excluir listas |
| `/tarefas-lista/[id]` | `TelaTarefasLista` | tarefas de uma lista: adicionar, marcar, excluir |
| `/pendentes` | `TelaPendentes` | tarefas não concluídas de todas as listas, com filtro |
