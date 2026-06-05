<template>
  <nav class="barra-lateral">
    <div class="logo-barra">
      <span class="icono-logo">⚽</span>
      <span class="texto-logo">LA LIGA</span>
    </div>

    <ul class="lista-nav">
      <li>
        <RouterLink to="/" class="enlace-nav">
          <span class="icono-nav">🏠</span> Inicio
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/clasificacion" class="enlace-nav">
          <span class="icono-nav">🏆</span> Clasificación
        </RouterLink>
      </li>

      <li class="etiqueta-grupo-nav">JORNADAS</li>
      <li>
        <RouterLink to="/jornadas" class="enlace-nav sangria-nav">
          <span class="icono-nav">📅</span> Jornadas
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/nuevo-partido" class="enlace-nav sangria-nav sub-nav">
          <span class="icono-nav">➕</span> Nuevo Partido
        </RouterLink>
      </li>

      <li class="etiqueta-grupo-nav">PLANTILLAS</li>
      <li>
        <RouterLink to="/equipos" class="enlace-nav sangria-nav">
          <span class="icono-nav">🛡️</span> Equipos
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/jugadores" class="enlace-nav sangria-nav">
          <span class="icono-nav">👤</span> Jugadores
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/nuevo-jugador" class="enlace-nav sangria-nav sub-nav">
          <span class="icono-nav">➕</span> Nuevo Jugador
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/eliminar-jugador" class="enlace-nav sangria-nav sub-nav">
          <span class="icono-nav">🗑️</span> Eliminar Jugador
        </RouterLink>
      </li>
    </ul>

    <div class="pie-barra">
      <span class="insignia-temporada">Temporada 2020/21</span>
    </div>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.barra-lateral {
  width: var(--barra-lateral-width);
  min-height: 100vh;
  background: var(--barra-lateral);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  flex-shrink: 0;
}

.logo-barra {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 24px 20px 20px;
  border-bottom: 1px solid var(--border);
}

.icono-logo { font-size: 22px; }

.texto-logo {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 22px;
  letter-spacing: 3px;
  color: var(--accent);
}

.lista-nav {
  list-style: none;
  padding: 12px 0;
  flex: 1;
}

.etiqueta-grupo-nav {
  padding: 16px 20px 4px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: var(--text3);
  text-transform: uppercase;
}

.enlace-nav {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 20px;
  color: var(--text2);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  border-left: 3px solid transparent;
}

.enlace-nav:hover {
  color: var(--text);
  background: var(--bg3);
}

.enlace-nav.router-link-active {
  color: var(--text);
  border-left-color: var(--accent);
  background: rgba(232, 0, 61, 0.08);
}

.sangria-nav { padding-left: 20px; }
.sub-nav    { padding-left: 28px; font-size: 13px; }

.icono-nav { font-size: 14px; }

.pie-barra {
  padding: 16px 20px;
  border-top: 1px solid var(--border);
}

.insignia-temporada {
  font-size: 11px;
  color: var(--text3);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
}
</style>
