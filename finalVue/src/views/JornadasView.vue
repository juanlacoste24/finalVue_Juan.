<template>
  <div class="pagina aparecer">
    <h1 class="titulo-pagina">Jor<span>nadas</span></h1>

    <div v-if="loading" class="loading">Cargando partidos...</div>

    <template v-else>
      
      <div class="selector-wrap">
        <div class="grupo-formulario" style="max-width: 340px">
          <label for="jornada-sel">Selecciona una jornada</label>
          <select id="jornada-sel" v-model="selectedRound" class="control-formulario">
            <option value="">-- Elige una jornada --</option>
            <option v-for="j in rounds" :key="j.round" :value="j.round">
              {{ j.round }} — {{ formatDate(j.date) }}
            </option>
          </select>
        </div>
      </div>

      
      <div v-if="selectedRound" class="partidos-list aparecer">
        <PartidoCard
          v-for="match in filteredMatches"
          :key="match.id"
          :match="match"
          @guardar-resultado="handleGuardarResultado"
        />
      </div>

      <div v-else class="hint-msg">
        Selecciona una jornada para ver sus partidos
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useLeagueStore } from '../stores/league.js'
import PartidoCard from '../components/PartidoCard.vue'

const store = useLeagueStore()
const loading = ref(true)
const selectedRound = ref('')

onMounted(async () => {
  await Promise.all([store.fetchMatches(), store.fetchClubs()])
  loading.value = false
})


const rounds = computed(() => {
  const map = new Map()
  for (const m of store.matches) {
    if (!map.has(m.round)) map.set(m.round, m.date)
  }
  return Array.from(map, ([round, date]) => ({ round, date }))
    .sort((a, b) => {
      const n = s => parseInt(s.replace(/\D/g, ''))
      return n(a.round) - n(b.round)
    })
})

const filteredMatches = computed(() =>
  store.matches.filter(m => m.round === selectedRound.value)
)

function formatDate(d) {
  if (!d) return ''
  const [y, mo, day] = d.split('-')
  return `${day}/${mo}/${y}`
}

async function handleGuardarResultado({ match, score }) {

  const updated = { ...match, score }
  await store.updateMatch(updated)

  
  const [g1, g2] = score
  const club1 = store.clubs.find(c => c.name === match.team1)
  const club2 = store.clubs.find(c => c.name === match.team2)
  if (!club1 || !club2) return

  if (g1 > g2) {
    await store.updateClub({ ...club1, points: club1.points + 3 })
  } else if (g2 > g1) {
    await store.updateClub({ ...club2, points: club2.points + 3 })
  } else {
    await store.updateClub({ ...club1, points: club1.points + 1 })
    await store.updateClub({ ...club2, points: club2.points + 1 })
  }
}
</script>

<style scoped>
.selector-wrap {
  margin-bottom: 28px;
}

.partidos-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 680px;
}

.hint-msg {
  color: var(--text3);
  font-size: 14px;
  padding: 32px 0;
}

.loading { color: var(--text2); padding: 40px 0; }
</style>
