import { createRouter, createWebHistory } from 'vue-router'

import InicioView from '../views/InicioView.vue'
import ClasificacionView from '../views/ClasificacionView.vue'
import JornadasView from '../views/JornadasView.vue'
import NuevoPartidoView from '../views/NuevoPartidoView.vue'
import EquiposView from '../views/EquiposView.vue'
import JugadoresView from '../views/JugadoresView.vue'
import NuevoJugadorView from '../views/NuevoJugadorView.vue'
import EliminarJugadorView from '../views/EliminarJugadorView.vue'

const routes = [
  { path: '/',                  name: 'Inicio',          component: InicioView },
  { path: '/clasificacion',     name: 'Clasificacion',   component: ClasificacionView },
  { path: '/jornadas',          name: 'Jornadas',        component: JornadasView },
  { path: '/nuevo-partido',     name: 'NuevoPartido',    component: NuevoPartidoView },
  { path: '/equipos',           name: 'Equipos',         component: EquiposView },
  { path: '/jugadores',         name: 'Jugadores',       component: JugadoresView },
  { path: '/nuevo-jugador',     name: 'NuevoJugador',    component: NuevoJugadorView },
  { path: '/eliminar-jugador',  name: 'EliminarJugador', component: EliminarJugadorView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
