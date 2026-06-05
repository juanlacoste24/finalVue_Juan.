<template>
  <div class="tarjeta form-wrap">
    <h3 class="form-title">Nuevo Jugador</h3>
    <hr class="separador" />

    <div class="grupo-formulario">
      <label>Nombre</label>
      <input
        v-model="form.name"
        type="text"
        class="control-formulario"
        placeholder="Nombre del jugador"
      />
    </div>

    <div class="grupo-formulario">
      <label>Equipo</label>
      <input
        v-if="equipoFijo"
        :value="equipoFijo"
        type="text"
        class="control-formulario"
        readonly
        style="opacity:0.6; cursor:not-allowed"
      />
      <select v-else v-model="form.team" class="control-formulario">
        <option value="">-- Selecciona equipo --</option>
        <option v-for="c in store.clubs" :key="c.id" :value="c.name">
          {{ c.name }}
        </option>
      </select>
    </div>

    <div class="grupo-formulario">
      <label>Goles</label>
      <input
        v-model.number="form.scores"
        type="number"
        min="0"
        class="control-formulario"
        placeholder="0"
      />
    </div>

    <div v-if="errorMsg" class="error-msg">⚠️ {{ errorMsg }}</div>
    <div v-if="successMsg" class="success-msg">✅ {{ successMsg }}</div>

    <button
      class="boton boton-primario"
      style="width:100%;justify-content:center"
      :disabled="!formValido || saving"
      @click="guardar"
    >
      {{ saving ? 'Guardando...' : 'Guardar Jugador' }}
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useLeagueStore } from '../stores/league.js'

const props = defineProps({
  equipoFijo: { type: String, default: '' },
})
const emit = defineEmits(['jugador-guardado'])

const store = useLeagueStore()
const saving = ref(false)
const errorMsg = ref('')
const successMsg = ref('')

const form = ref({ name: '', team: '', scores: 0 })

const formValido = computed(() => {
  const team = props.equipoFijo || form.value.team
  return form.value.name.trim() && team
})

async function guardar() {
  errorMsg.value = ''
  successMsg.value = ''
  saving.value = true

  await store.addPlayer({
    name: form.value.name.trim(),
    team: props.equipoFijo || form.value.team,
    scores: Number(form.value.scores) || 0,
  })

  saving.value = false
  successMsg.value = 'Jugador guardado correctamente'
  form.value = { name: '', team: '', scores: 0 }
  emit('jugador-guardado')
}
</script>

<style scoped>
.form-wrap { padding: 20px; }
.form-title { font-size: 15px; font-weight: 700; margin-bottom: 12px; }

.error-msg {
  background: rgba(232,0,61,0.1);
  border: 1px solid rgba(232,0,61,0.3);
  color: #ff6680;
  padding: 10px 14px;
  border-radius: var(--radius);
  font-size: 13px;
  margin-bottom: 14px;
}
.success-msg {
  background: rgba(0,200,120,0.1);
  border: 1px solid rgba(0,200,120,0.3);
  color: var(--success);
  padding: 10px 14px;
  border-radius: var(--radius);
  font-size: 13px;
  margin-bottom: 14px;
}
</style>
