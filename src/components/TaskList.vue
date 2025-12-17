<template>
  <transition-group
    name="list"
    tag="ul"
    class="task-list"
  >
    <TaskItem
      v-for="task in taskStore.filteredTasks"
      :key="task.id"
      :task="task"
      @toggle="taskStore.toggleTask(task.id)"
      @delete="taskStore.deleteTask(task.id)"
      @update="taskStore.updateTask(task.id, $event)"
      
    />
  </transition-group>

  <p v-if="taskStore.filteredTasks.length === 0" class="empty">
    Nenhuma tarefa encontrada.
  </p>
</template>

<script setup>
import { useTaskStore } from '../stores/tasks'
import TaskItem from './TaskItem.vue'

const taskStore = useTaskStore()
</script>

<style scoped>
.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Texto quando não há tarefas */
.empty {
  text-align: center;
  margin-top: 1.2rem;
  color: rgba(255, 255, 255, 0.45);
  font-size: 0.95rem;
}

/* 🎬 Animações Vue: entrar / sair / mover */
.list-enter-active,
.list-leave-active {
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.list-move {
  transition: transform 0.4s ease;
}

/* Estado inicial da entrada */
.list-enter-from {
  opacity: 0;
  transform: translateY(-12px) scale(0.97);
}


/* Estado final da saída */
.list-leave-to {
  opacity: 0;
  transform: translateX(12px) scale(0.95);
}

</style>