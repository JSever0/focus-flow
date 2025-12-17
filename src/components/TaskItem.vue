<template>
  <li class="task-item" :class="{ shake: isShaking }">
    <label class="checkbox">
      <input
        type="checkbox"
        :checked="task.done"
        @change="playAndToggle"

      />
      <span class="checkmark"></span>
    </label>

    <span
      v-if="!isEditing"
      :class="{ done: task.done }"
      @dblclick="startEdit"
    >
      {{ task.title }}
    </span>

    <input
      v-else
      v-model="editTitle"
      @keyup.enter="confirmEdit"
      @keyup.esc="cancelEdit"
      @blur="cancelEdit"
      class="edit-input"
    />

    <button class="delete" @click="playDeleteAndRemove">✕</button>
  </li>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['toggle', 'delete', 'update'])

const isEditing = ref(false)
const editTitle = ref(props.task.title)
const isShaking = ref(false)


watch(
  () => props.task.title,
  (newTitle) => {
    if (!isEditing.value) {
      editTitle.value = newTitle
    }
  }
)

function startEdit() {
  isEditing.value = true
  editTitle.value = props.task.title
}

function confirmEdit() {
  emit('update', editTitle.value)
  isEditing.value = false
}

function cancelEdit() {
  isEditing.value = false
}
let doneSound = null

function getSound() {
  if (!doneSound) {
    doneSound = new Audio('/click.mp3')
    doneSound.volume = 1
  }
  return doneSound
}

function playAndToggle() {
  const sound = getSound()
  sound.currentTime = 0

  sound.play().catch(() => {
    console.log('Navegador bloqueou autoplay, mas o clique foi registrado')
  })

  emit('toggle')
}

let deleteSound = null

function getDeleteSound() {
  if (!deleteSound) {
    deleteSound = new Audio('/delete.mp3')
    deleteSound.volume = 1
  }
  return deleteSound
}

function playDeleteAndRemove() {
  const sound = getDeleteSound()
  sound.currentTime = 0
  sound.play().catch(() => {})

  isShaking.value = true

  setTimeout(() => {
    emit('delete')
  }, 300)
}

</script>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 14px;
  background: #070b11;
  border: 1px solid #020617;
  transition: all 0.3s ease;
  animation: taskPop 0.25s ease;
}

/* animação ao aparecer */
@keyframes taskPop {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(-6px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* hover moderno */
.task-item:hover {
  background: #0b1220;
  transform: translateX(2px);
}

/* checkbox customizado */
.checkbox {
  position: relative;
  width: 22px;
  height: 22px;
}

.checkbox input {
  opacity: 0;
  position: absolute;
  inset: 0;
  cursor: pointer;
}

.checkmark {
  width: 18px;
  height: 18px;
  border-radius: 6px;
  border: 1px solid #1f2937;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ✅ efeito visual ao marcar */
.checkbox input:checked + .checkmark {
  background: linear-gradient(145deg, #22c55e, #16a34a);
  box-shadow: 0 0 10px rgba(34, 197, 94, 0.6);
  transform: scale(1.1);
}

/* Texto da tarefa */
span {
  flex: 1;
  transition: all 0.3s ease;
}

/* Efeito de tarefa concluída */
span.done {
  text-decoration: line-through;
  color: #9ca3af;
  animation: donePulse 0.3s ease;
}

/* brilho leve ao concluir */
@keyframes donePulse {
  0% {
    color: #22c55e;
    text-shadow: 0 0 8px rgba(34, 197, 94, 0.6);
  }
  100% {
    color: #9ca3af;
    text-shadow: none;
  }
}

/* input de edição */
.edit-input {
  flex: 1;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid #020617;
  background: #020617;
  color: white;
  outline: none;
}

/* botão excluir */
.delete {
  margin-left: auto;
  border: none;
  background: transparent;
  color: #ef4444;
  cursor: pointer;
  font-size: 1.1rem;
  transition: all 0.2s ease;
}

.delete:hover {
  color: #ff0000;
  transform: scale(1.15);
}

/*  efeito shake ao excluir */
.shake {
  animation: shakeAnim 0.3s ease-in-out;
}

@keyframes shakeAnim {
  0% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  50% { transform: translateX(4px); }
  75% { transform: translateX(-4px); }
  100% { transform: translateX(0); }
}

</style>