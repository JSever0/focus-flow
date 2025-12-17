import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'vue-todo-tasks-v1'
const FILTER_KEY = 'vue-todo-filter-v1'

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (Array.isArray(saved)) {
      return saved
    }
  } catch (e) {
    // se der erro, ignora e volta pro padrão
  }

  // tarefas iniciais padrão
  return [
    { id: 1, title: 'Estudar Vue 3', done: false },
    { id: 2, title: 'Ler capítulo 8 do livro', done: true }
  ]
}

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref(loadTasks())
  const filterStatus = ref(localStorage.getItem(FILTER_KEY) || 'all') // all | done | pending

  const filteredTasks = computed(() => {
    if (filterStatus.value === 'done') {
      return tasks.value.filter(t => t.done)
    }
    if (filterStatus.value === 'pending') {
      return tasks.value.filter(t => !t.done)
    }
    return tasks.value
  })

  function addTask(title) {
    const cleanTitle = title.trim()
    if (!cleanTitle) return
    tasks.value.push({
      id: Date.now(),
      title: cleanTitle,
      done: false
    })
  }

  function toggleTask(id) {
    const task = tasks.value.find(t => t.id === id)
    if (task) task.done = !task.done
  }

  function updateTask(id, newTitle) {
    const cleanTitle = newTitle.trim()
    const task = tasks.value.find(t => t.id === id)
    if (task && cleanTitle) {
      task.title = cleanTitle
    }
  }

  function deleteTask(id) {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  // 🔄 sempre que tasks mudar, salva no localStorage
  watch(
    tasks,
    (newTasks) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
    },
    { deep: true }
  )

  // 🔄 salva também o filtro selecionado
  watch(filterStatus, (newFilter) => {
    localStorage.setItem(FILTER_KEY, newFilter)
  })

  return {
    tasks,
    filterStatus,
    filteredTasks,
    addTask,
    toggleTask,
    updateTask,
    deleteTask
  }
})

