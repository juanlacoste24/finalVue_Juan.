<template>
  <div class="pagina aparecer">
    <h1 class="titulo-pagina">Eliminar <span>Jugador</span></h1>

    <div class="tarjeta form-tarjeta" style="max-width:460px">
      <div class="grupo-formulario">
        <label>Equipo</label>
        <select v-model="selectedTeam" class="control-formulario" @change="selectedPlayer = null">
          <option value="">-- Selecciona un equipo --</option>
          <option v-for="c in store.clubs" :key="c.id" :value="c.name">
            {{ c.name }}
          </option>
        </select>
      </div>

      <div class="grupo-formulario" v-if="selectedTeam">
        <label>Jugador</label>
        <select v-model="selectedPlayer" class="control-formulario">
          <option value="">-- Selecciona un jugador --</option>
          <option v-for="p in teamPlayers" :key="p.id" :value="p">
            {{ p.name }}
          </option>
        </select>
      </div>

      <div v-if="selectedPlayer" class="player-preview aparecer">
        <span class="preview-icon">👤</span>
        <div>
          <p class="preview-name">{{ selectedPlayer.name }}</p>
          <p class="preview-info">{{ selectedPlayer.team }} · ⚽ {{ selectedPlayer.scores }} goles</p>
        </div>
      </div>

      <div v-if="successMsg" class="success-msg">✅ {{ successMsg }}</div>

      <button
        class="boton boton-peligro"
        style="width:100%;justify-content:center"
        :disabled="!selectedPlayer"
        @click="eliminar"
      >
        🗑️ Eliminar Jugador
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useLeagueStore } from '../stores/league.js'

const store = useLeagueStore()
const selectedTeam = ref('')
const selectedPlayer = ref(null)
const successMsg = ref('')

onMounted(async () => {
  await Promise.all([store.fetchClubs(), store.fetchPlayers()])
})

const teamPlayers = computed(() =>
  store.players.filter(p => p.team === selectedTeam.value)
)

async function eliminar() {
  if (!selectedPlayer.value) return
  if (!confirm(`¿Eliminar a ${selectedPlayer.value.name}?`)) return

  await store.deletePlayer(selectedPlayer.value.id)
  successMsg.value = `${selectedPlayer.value.name} eliminado correctamente`
  selectedPlayer.value = null

  setTimeout(() => successMsg.value = '', 3000)
}
</script>

<style scoped>
.form-tarjeta { padding: 28px; }

.player-preview {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  background: var(--bg3);
  border-radius: var(--radius);
  margin-bottom: 18px;
}

.preview-icon { font-size: 28px; }
.preview-name { font-weight: 700; font-size: 15px; }
.preview-info { font-size: 12px; color: var(--text2); margin-top: 2px; }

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
