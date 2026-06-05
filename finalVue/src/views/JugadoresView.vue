<template>
  <div class="pagina aparecer">
    <h1 class="titulo-pagina">Juga<span>dores</span></h1>

    <div v-if="loading" class="loading">Cargando...</div>

    <div v-else class="jugadores-layout">
     
      <div class="equipos-col">
        <h3 class="col-header">Equipos</h3>
        <ul class="equipos-list">
          <li
            v-for="club in store.clubs"
            :key="club.id"
            class="equipo-item"
            :class="{ active: selectedClub?.id === club.id }"
            @click="selectClub(club)"
          >
            <span class="eq-icon">🛡️</span>
            {{ club.name }}
          </li>
        </ul>
      </div>

      
      <div class="players-col">
        <template v-if="selectedClub">
          <h3 class="col-header">{{ selectedClub.name }}</h3>
          <div v-if="clubPlayers.length === 0" class="empty-msg">
            Sin jugadores registrados
          </div>
          <ul v-else class="players-list">
            <li
              v-for="p in clubPlayers"
              :key="p.id"
              class="player-item"
              :class="{ active: selectedPlayer?.id === p.id }"
              @click="selectPlayer(p)"
            >
              <span>{{ p.name }}</span>
              <span class="goal-count">⚽ {{ p.scores }}</span>
            </li>
          </ul>
        </template>
        <div v-else class="hint">Selecciona un equipo</div>
      </div>

      
      <div class="detail-col" v-if="selectedPlayer">
        <div class="tarjeta detail-tarjeta aparecer">
          <div class="detail-header">
            <div class="avatar">{{ initials }}</div>
            <div>
              <h2 class="detail-name">{{ selectedPlayer.name }}</h2>
              <p class="detail-team">{{ selectedPlayer.team }}</p>
            </div>
          </div>
          <hr class="separador" />

          <div class="stat-row">
            <span class="stat-label">Goles totales</span>
            <span class="stat-value">⚽ {{ selectedPlayer.scores }}</span>
          </div>

          
          <div class="action-section">
            <p class="action-label">Sumar goles</p>
            <div class="goles-row">
              <input
                v-model.number="golesASumar"
                type="number"
                min="1"
                class="control-formulario"
                style="width:80px"
                placeholder="0"
              />
              <button
                class="boton boton-exito"
                :disabled="!golesASumar || golesASumar <= 0"
                @click="sumarGoles"
              >
                Sumar
              </button>
            </div>
          </div>

          <hr class="separador" />

          
          <button class="boton boton-peligro" style="width:100%;justify-content:center" @click="eliminarJugador">
            🗑️ Eliminar Jugador
          </button>

          <div v-if="msg" class="success-msg" style="margin-top:12px">{{ msg }}</div>
        </div>
      </div>

      <div v-else-if="selectedClub" class="detail-col hint-panel">
        <div class="tarjeta" style="padding:24px;text-align:center;color:var(--text3)">
          Selecciona un jugador para ver su información
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useLeagueStore } from '../stores/league.js'

const store = useLeagueStore()
const loading = ref(true)
const selectedClub = ref(null)
const selectedPlayer = ref(null)
const golesASumar = ref('')
const msg = ref('')

onMounted(async () => {
  await Promise.all([store.fetchClubs(), store.fetchPlayers()])
  loading.value = false
})

const clubPlayers = computed(() =>
  store.players.filter(p => p.team === selectedClub.value?.name)
)

const initials = computed(() => {
  if (!selectedPlayer.value) return ''
  return selectedPlayer.value.name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
})

function selectClub(club) {
  selectedClub.value = club
  selectedPlayer.value = null
  golesASumar.value = ''
  msg.value = ''
}

function selectPlayer(p) {
  selectedPlayer.value = selectedPlayer.value?.id === p.id ? null : p
  golesASumar.value = ''
  msg.value = ''
}

async function sumarGoles() {
  if (!golesASumar.value || golesASumar.value <= 0) return
  const updated = {
    ...selectedPlayer.value,
    scores: selectedPlayer.value.scores + Number(golesASumar.value),
  }
  await store.updatePlayer(updated)
  selectedPlayer.value = store.players.find(p => p.id === selectedPlayer.value.id)
  golesASumar.value = ''
  msg.value = '✅ Goles actualizados'
  setTimeout(() => msg.value = '', 2500)
}

async function eliminarJugador() {
  if (!confirm(`¿Eliminar a ${selectedPlayer.value.name}?`)) return
  await store.deletePlayer(selectedPlayer.value.id)
  selectedPlayer.value = null
}
</script>

<style scoped>
.jugadores-layout {
  display: grid;
  grid-template-columns: 220px 220px 1fr;
  gap: 16px;
  align-items: start;
}

.col-header {
  font-size: 12px;
  font-weight: 700;
  color: var(--text3);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 10px;
}

.equipos-list,
.players-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.equipo-item,
.player-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  transition: background 0.15s;
  border: 1px solid transparent;
}

.equipo-item:hover,
.player-item:hover { background: var(--tarjeta-hover); }

.equipo-item.active,
.player-item.active {
  background: rgba(232,0,61,0.08);
  border-color: rgba(232,0,61,0.3);
  color: var(--text);
}

.eq-icon { font-size: 13px; }

.player-item { justify-content: space-between; }
.goal-count { font-size: 12px; color: var(--text3); }


.detail-tarjeta { padding: 24px; }

.detail-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Bebas Neue', sans-serif;
  font-size: 20px;
  letter-spacing: 1px;
  flex-shrink: 0;
}

.detail-name { font-size: 17px; font-weight: 700; }
.detail-team { font-size: 12px; color: var(--text2); }

.stat-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
}

.stat-label { font-size: 13px; color: var(--text2); }
.stat-value { font-size: 14px; font-weight: 600; }

.action-section { margin: 14px 0; }
.action-label {
  font-size: 12px;
  color: var(--text3);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.goles-row { display: flex; gap: 10px; align-items: center; }

.hint { color: var(--text3); font-size: 13px; padding: 16px 0; }
.loading { color: var(--text2); }
.empty-msg { color: var(--text3); font-size: 13px; padding: 10px 0; }

.success-msg {
  background: rgba(0,200,120,0.1);
  border: 1px solid rgba(0,200,120,0.3);
  color: var(--success);
  padding: 8px 12px;
  border-radius: var(--radius);
  font-size: 13px;
}
</style>
