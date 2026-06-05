<template>
  <div class="pagina aparecer">
    <h1 class="titulo-pagina">Equi<span>pos</span></h1>

    <div v-if="loading" class="loading">Cargando equipos...</div>

    <div v-else class="equipos-layout">
      
      <div class="equipos-col">
        <div
          v-for="club in store.clubs"
          :key="club.id"
          class="equipo-tarjeta tarjeta"
          :class="{ active: selectedClub?.id === club.id }"
          @click="selectClub(club)"
        >
          <div class="equipo-header">
            <span class="equipo-icon">🛡️</span>
            <span class="equipo-name">{{ club.name }}</span>
            <span class="insignia insignia-gold">{{ clubPlayersMap[club.name]?.length || 0 }} jug.</span>
          </div>

          
          <ul v-if="selectedClub?.id === club.id" class="players-mini aparecer">
            <li
              v-for="p in clubPlayersMap[club.name] || []"
              :key="p.id"
              class="player-mini-item"
            >
              <span>{{ p.name }}</span>
              <span class="mini-goals">⚽ {{ p.scores }}</span>
            </li>
            <li v-if="!clubPlayersMap[club.name]?.length" class="no-players">
              Sin jugadores registrados
            </li>
          </ul>
        </div>
      </div>

      
      <div class="action-panel">
        <div class="tarjeta action-tarjeta">
          <p class="action-hint" v-if="!selectedClub">
            Selecciona un equipo para añadir jugadores
          </p>
          <template v-else>
            <p class="action-team">{{ selectedClub.name }}</p>
            <button
              class="boton boton-primario"
              style="width:100%;justify-content:center"
              @click="irANuevoJugador"
            >
              ➕ Nuevo Jugador
            </button>
          </template>
        </div>

        
        <NuevoJugadorForm
          v-if="showForm"
          :equipo-fijo="selectedClub.name"
          @jugador-guardado="onJugadorGuardado"
          class="aparecer"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useLeagueStore } from '../stores/league.js'
import NuevoJugadorForm from '../components/NuevoJugadorForm.vue'

const store = useLeagueStore()
const loading = ref(true)
const selectedClub = ref(null)
const showForm = ref(false)

onMounted(async () => {
  await Promise.all([store.fetchClubs(), store.fetchPlayers()])
  loading.value = false
})

const clubPlayersMap = computed(() => {
  const map = {}
  for (const p of store.players) {
    if (!map[p.team]) map[p.team] = []
    map[p.team].push(p)
  }
  return map
})

function selectClub(club) {
  if (selectedClub.value?.id === club.id) {
    selectedClub.value = null
    showForm.value = false
  } else {
    selectedClub.value = club
    showForm.value = false
  }
}

function irANuevoJugador() {
  showForm.value = true
}

async function onJugadorGuardado() {
  showForm.value = false
  await store.fetchPlayers()
}
</script>

<style scoped>
.equipos-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 20px;
  align-items: start;
}

.equipos-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.equipo-tarjeta {
  cursor: pointer;
  transition: all 0.2s;
  padding: 14px 18px;
}

.equipo-tarjeta:hover { background: var(--tarjeta-hover); }
.equipo-tarjeta.active { border-color: var(--accent); background: rgba(232,0,61,0.05); }

.equipo-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.equipo-icon { font-size: 16px; }
.equipo-name { font-weight: 600; font-size: 14px; flex: 1; }

.players-mini {
  list-style: none;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.player-mini-item {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text2);
  padding: 4px 0;
}

.mini-goals { color: var(--text3); font-size: 12px; }
.no-players { color: var(--text3); font-size: 13px; }


.action-panel {
  position: sticky;
  top: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.action-tarjeta { padding: 20px; }
.action-hint { color: var(--text3); font-size: 13px; text-align: center; }
.action-team { font-weight: 700; font-size: 15px; margin-bottom: 14px; }

.loading { color: var(--text2); }
</style>
