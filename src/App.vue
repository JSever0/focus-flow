<template>
  <div class="page-wrapper">
    
    <button class="theme-toggle" @click="toggleTheme" title="Alternar Tema">
      {{ theme === 'dark' ? '☀️' : '🌙' }}
    </button>

    <main class="app">
      <h1>Focus Flow</h1>

      <TaskForm />

      <section class="filters">
        <button
          v-for="option in filterOptions"
          :key="option.value"
          :class="{ active: option.value === taskStore.filterStatus }"
          @click="taskStore.filterStatus = option.value"
        >
          {{ option.label }}
        </button>
      </section>

      <TaskList />
    </main>
  </div>
</template>

<script setup>
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import { useTaskStore } from './stores/tasks'

const taskStore = useTaskStore()

const filterOptions = [
  { value: 'all', label: 'Todas' },
  { value: 'done', label: 'Concluídas' },
  { value: 'pending', label: 'Pendentes' }
]
import { onMounted, ref } from 'vue'

const theme = ref('dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.body.className = theme.value
  localStorage.setItem('theme', theme.value)
}

onMounted(() => {
  const saved = localStorage.getItem('theme') || 'dark'
  theme.value = saved
  document.body.className = saved
})

</script>

<style scoped>
/* Wrapper principal para centralizar e servir de âncora */
.page-wrapper {
  position: relative; /* Essencial para o botão absoluto funcionar */
  max-width: 600px;
  margin: 4rem auto;
}

.app {
  /* margin removida daqui e passada para o wrapper */
  padding: 2rem;
  background: var(--card-dark);
  color: var(--text-dark);
  border-radius: 24px;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.75);
  animation: appIn 0.5s ease;
  position: relative;
  z-index: 1;
}

/* Botão Redondo e Flutuante */
.theme-toggle {
  position: absolute;
  top: -25px;
  right: -10px;
  
  /* MEDIDAS FORÇADAS PARA GARANTIR O CÍRCULO */
  width: 50px !important;
  height: 50px !important;
  min-width: 50px !important; /* Impede de encolher */
  border-radius: 50% !important;
  padding: 0 !important;      /* Remove enchimento interno */
  
  /* Centralizar o ícone */
  display: flex;
  align-items: center;
  justify-content: center;
  
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  border: 4px solid var(--bg-body, #111827); 
  font-size: 1.5rem;
  cursor: pointer;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  z-index: 10;
}

.theme-toggle:hover {
  transform: scale(1.15) rotate(15deg);
  box-shadow: 0 15px 25px -5px rgba(99, 102, 241, 0.5);
}

.theme-toggle:active {
  transform: scale(0.9);
}

/* Entrada suave do app */
@keyframes appIn {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

h1 {
  text-align: center;
  margin-bottom: 1.2rem;
  font-size: 1.8rem;
  letter-spacing: 0.4px;
}

/* Filtros */
.filters {
  display: flex;
  gap: 0.6rem;
  margin: 1.4rem 0 1.6rem;
}

.filters button {
  flex: 1;
  padding: 0.6rem 0;
  border-radius: 999px;
  border: none;
  background: var(--bg-dark);          /* ← mudou */
  color: var(--muted-dark);            /* ← mudou */
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.4),
              0 6px 20px rgba(0,0,0,0.6);
}

.filters button:hover {
  transform: translateY(-2px) scale(1.02);
  color: var(--text-dark);            /* ← mudou */
}

.filters button.active {
  background: var(--primary);         /* ← mudou */
  color: #fff;
  font-weight: 700;
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.35);
}


.theme-toggle {
  width: 100%;
  margin: 10px 0 16px;
  border-radius: 999px;
  background: rgba(99, 102, 241, 0.15);
  color: #c7d2fe;
  padding: 8px;
  font-weight: 600;
  border: 1px solid rgba(99, 102, 241, 0.35);
  cursor: pointer;
}

</style>