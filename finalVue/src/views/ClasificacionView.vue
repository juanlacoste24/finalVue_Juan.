<template>
  <div class="pagina aparecer">
    <h1 class="titulo-pagina">Clasi<span>ficación</span></h1>

    <div v-if="loading" class="loading">Cargando datos...</div>

    <div v-else class="clasificacion-layout">
      
      <div class="tabla-tarjeta tarjeta">
        <table class="tabla">
          <thead>
            <tr>
              <th class="col-pos">#</th>
              <th class="col-team">Equipo</th>
              <th class="col-pts">Pts</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(club, idx) in sortedClubs"
              :key="club.id"
              class="tabla-row"
              :class="{ active: selectedClub?.id === club.id, 'top3': idx < 3, 'descenso': idx >= 17 }"
              @click="selectClub(club)"
            >
              <td class="col-pos">
                <span class="pos-num" :class="posClass(idx)">{{ idx + 1 }}</span>
              </td>
              <td class="col-team">
                <span class="team-icon">🛡️</span>
                {{ club.name }}
              </td>
              <td class="col-pts">
                <strong class="pts">{{ club.points }}</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      
      <div class="jugadores-panel tarjeta" v-if="selectedClub">
        <div class="panel-header">
          <h2 class="panel-title">🛡️ {{ selectedClub.name }}</h2>
          <span class="insignia insignia-gold">{{ selectedClub.points }} pts</span>
        </div>
        <hr class="separador" />
        <p class="panel-subtitle">Plantilla</p>
        <div v-if="clubPlayers.length === 0" class="empty-msg">
          Sin jugadores registrados
        </div>
        <ul v-else class="player-list">
          <li v-for="p in clubPlayers" :key="p.id" class="player-item">
            <span class="player-name">{{ p.name }}</span>
            <span class="player-goals">
              <span class="goal-icon">⚽</span> {{ p.scores }}
            </span>
          </li>
        </ul>
      </div>

      <div v-else class="panel-hint tarjeta">
        <span>👈 Selecciona un equipo para ver su plantilla</span>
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

onMounted(async () => {
  await Promise.all([store.fetchClubs(), store.fetchPlayers()])
  loading.value = false
})

const sortedClubs = computed(() =>
  [...store.clubs].sort((a, b) => b.points - a.points)
)

const clubPlayers = computed(() =>
  store.players.filter(p => p.team === selectedClub.value?.name)
)

function selectClub(club) {
  selectedClub.value = selectedClub.value?.id === club.id ? null : club
}

function posClass(idx) {
  if (idx === 0) return 'gold'
  if (idx === 1) return 'silver'
  if (idx === 2) return 'bronze'
  if (idx >= 17) return 'red'
  return ''
}
</script>

<style scoped>
.clasificacion-layout {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 20px;
  align-items: start;
}

.tabla-tarjeta { padding: 0; overflow: hidden; }

.tabla {
  width: 100%;
  border-collapse: collapse;
}

.tabla thead th {
  padding: 14px 16px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  color: var(--text3);
  text-transform: uppercase;
  letter-spacing: 1px;
  background: var(--bg3);
  border-bottom: 1px solid var(--border);
}

.tabla-row {
  cursor: pointer;
  transition: background 0.15s;
  border-bottom: 1px solid rgba(255,255,255,0.04);
}

.tabla-row:hover { background: var(--tarjeta-hover); }
.tabla-row.active { background: rgba(232,0,61,0.08); }
.tabla-row.descenso { border-left: 3px solid #ff4444; }
.tabla-row.top3 { border-left: 3px solid var(--gold); }

.tabla-row td {
  padding: 12px 16px;
  font-size: 14px;
  color: var(--text);
}

.col-pos { width: 44px; }
.col-pts { width: 60px; text-align: right; }

.pos-num {
  display: inline-flex;
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 700;
}
.pos-num.gold   { background: rgba(245,197,24,0.2); color: var(--gold); }
.pos-num.silver { background: rgba(180,180,180,0.2); color: #ccc; }
.pos-num.bronze { background: rgba(205,127,50,0.2); color: #cd7f32; }
.pos-num.red    { color: #ff4444; }

.team-icon { margin-right: 6px; font-size: 13px; }

.pts {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 18px;
  color: var(--accent);
}


.jugadores-panel { position: sticky; top: 20px; }
.panel-header { display: flex; justify-content: space-between; align-items: center; }
.panel-title { font-size: 15px; font-weight: 700; }
.panel-subtitle { font-size: 11px; color: var(--text3); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }

.player-list { list-style: none; display: flex; flex-direction: column; gap: 8px; }

.player-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  background: var(--bg3);
  border-radius: 8px;
}

.player-name { font-size: 14px; }
.player-goals { display: flex; align-items: center; gap: 4px; font-size: 13px; color: var(--text2); }
.goal-icon { font-size: 11px; }

.empty-msg { color: var(--text3); font-size: 13px; padding: 12px 0; }

.panel-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text3);
  font-size: 14px;
  min-height: 120px;
  position: sticky;
  top: 20px;
}

.loading { color: var(--text2); padding: 40px 0; }
</style>
