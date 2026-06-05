<template>
  <div class="pagina aparecer">
    <h1 class="titulo-pagina">Nuevo <span>Jugador</span></h1>
    <div style="max-width:480px">
      <NuevoJugadorForm
        :equipo-fijo="equipoFijo"
        @jugador-guardado="onGuardado"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLeagueStore } from '../stores/league.js'
import NuevoJugadorForm from '../components/NuevoJugadorForm.vue'

const route  = useRoute()
const router = useRouter()
const store  = useLeagueStore()


const equipoFijo = computed(() => route.query.equipo || '')

onMounted(() => store.fetchClubs())

function onGuardado() {
  
}
</script>
