<template>
  <form @submit.prevent="handleSubmit" class="task-form">
    <input
      v-model="title"
      type="text"
      placeholder="Digite uma nova tarefa"
    />
    <button type="submit">Adicionar</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../stores/tasks'

const taskStore = useTaskStore()
const title = ref('')

function handleSubmit() {
  taskStore.addTask(title.value)
  title.value = ''
}
</script>

<style scoped>
.task-form {
  display: flex;
  gap: 0.5rem;
}

.task-form input {
  flex: 1;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid #333;
  background: #1a1a1a;
  color: #fff;
}

.task-form button {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  background: var(--primary);
color: white;
  font-weight: 600;
  cursor: pointer;
}
</style>