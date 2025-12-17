# To-Do List com Filtros e Animações

Projeto desenvolvido para a disciplina de Front-end Frameworks, usando Vue.js 3.

## Objetivo

Criar uma aplicação simples de To-Do List com:
- CRUD de tarefas
- Filtro por status (todas, concluídas, pendentes)
- Animações de entrada/saída dos itens

## Tecnologias e conceitos usados

- Vue 3 (Composition API)
- Pinia para gerenciamento de estado global
- Vite como ferramenta de build e servidor de desenvolvimento
- Diretivas `v-model` e `v-for`
- Transições com `<transition-group>`
- Comunicação entre componentes com props e emits
- LocalStorage API (Persistência de dados e preferências)
- HTML5 Audio (Feedback sonoro de UI)
- Lifecycle Hooks (onMounted)
- Diretivas Vue (v-model, v-for, v-if)
- CSS Variables (Theming Dark/Light Mode)
- CSS Transitions & Animations ()
- Scoped CSS (Encapsulamento de estilos)
- Design Responsivo (Mobile-first concepts)

## Como rodar o projeto

1. Instalar o Node.js (versão LTS).
2. Abrir o terminal na pasta do projeto.
3. Rodar os comandos:

   ```bash
   npm install
   npm run dev

## Além dos requisitos, nós também usamos o localStorage do navegador para persistir as tarefas entre recarregamentos, o que é útil em aplicações reais.”