<template>
  <div class="pagina aparecer">
    <h1 class="titulo-pagina">Nuevo <span>Partido</span></h1>

    <div class="form-tarjeta tarjeta" style="max-width: 520px">
      <div class="grupo-formulario">
        <label for="jornada">Jornada</label>
        <input
          id="jornada"
          v-model="form.round"
          type="text"
          class="control-formulario"
          placeholder="Ej: Jornada 5"
          required
        />
      </div>

      <div class="grupo-formulario">
        <label for="fecha">Fecha</label>
        <input
          id="fecha"
          v-model="form.date"
          type="date"
          class="control-formulario"
          required
        />
      </div>

      <div class="grupo-formulario">
        <label for="team1">Equipo local</label>
        <select id="team1" v-model="form.team1" class="control-formulario" required>
          <option value="">-- Selecciona equipo local --</option>
          <option
            v-for="c in availableTeam1"
            :key="c.id"
            :value="c.name"
          >{{ c.name }}</option>
        </select>
      </div>

      <div class="grupo-formulario">
        <label for="team2">Equipo visitante</label>
        <select id="team2" v-model="form.team2" class="control-formulario" required>
          <option value="">-- Selecciona equipo visitante --</option>
          <option
            v-for="c in availableTeam2"
            :key="c.id"
            :value="c.name"
          >{{ c.name }}</option>
        </select>
      </div>

      <hr class="separador" />
      <p class="optional-label">Resultado (opcional)</p>

      <div class="score-row">
        <div class="grupo-formulario" style="flex:1">
          <label>Goles local</label>
          <input v-model.number="form.score1" type="number" min="0" class="control-formulario" placeholder="—" />
        </div>
        <span class="vs-sep">–</span>
        <div class="grupo-formulario" style="flex:1">
          <label>Goles visitante</label>
          <input v-model.number="form.score2" type="number" min="0" class="control-formulario" placeholder="—" />
        </div>
      </div>

      <div v-if="errorMsg" class="error-msg">⚠️ {{ errorMsg }}</div>
      <div v-if="successMsg" class="success-msg">✅ {{ successMsg }}</div>

      <button
        class="boton boton-primario"
        style="width:100%;justify-content:center"
        :disabled="!formValido || saving"
        @click="guardar"
      >
        {{ saving ? 'Guardando...' : 'Guardar Partido' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useLeagueStore } from '../stores/league.js'

const store = useLeagueStore()
const saving = ref(false)
const errorMsg = ref('')
const successMsg = ref('')

const form = ref({
  round: '',
  date: '',
  team1: '',
  team2: '',
  score1: '',
  score2: '',
})

onMounted(() => store.fetchClubs())

// Equipos que ya juegan en esa jornada
const busyInRound = computed(() => {
  if (!form.value.round) return []
  return store.matches
    .filter(m => m.round === form.value.round)
    .flatMap(m => [m.team1, m.team2])
})

const availableTeam1 = computed(() =>
  store.clubs.filter(c => !busyInRound.value.includes(c.name))
)

const availableTeam2 = computed(() =>
  store.clubs.filter(c =>
    !busyInRound.value.includes(c.name) && c.name !== form.value.team1
  )
)

const formValido = computed(() =>
  form.value.round.trim() &&
  form.value.date &&
  form.value.team1 &&
  form.value.team2 &&
  form.value.team1 !== form.value.team2
)

async function guardar() {
  errorMsg.value = ''
  successMsg.value = ''

  // Validar que ninguno de los equipos juegue dos veces en la misma jornada
  if (busyInRound.value.includes(form.value.team1)) {
    errorMsg.value = `${form.value.team1} ya tiene un partido en ${form.value.round}`
    return
  }
  if (busyInRound.value.includes(form.value.team2)) {
    errorMsg.value = `${form.value.team2} ya tiene un partido en ${form.value.round}`
    return
  }

  saving.value = true
  const match = {
    round: form.value.round.trim(),
    date: form.value.date,
    team1: form.value.team1,
    team2: form.value.team2,
  }

  const hasResult =
    form.value.score1 !== '' &&
    form.value.score2 !== ''

  if (hasResult) {
    match.score = [Number(form.value.score1), Number(form.value.score2)]
  }

  await store.addMatch(match)
  saving.value = false
  successMsg.value = 'Partido guardado correctamente'

  // Reset form
  form.value = { round: '', date: '', team1: '', team2: '', score1: '', score2: '' }
}
</script>

<style scoped>
.form-tarjeta { padding: 28px; }

.optional-label {
  font-size: 12px;
  color: var(--text3);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 14px;
}

.score-row {
  display: flex;
  align-items: flex-end;
  gap: 14px;
}

.vs-sep {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 28px;
  color: var(--text3);
  padding-bottom: 8px;
}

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
