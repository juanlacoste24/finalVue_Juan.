<template>
  <div class="pagina inicio">
    <div class="hero aparecer">
      <div class="hero-insignia">TEMPORADA OFICIAL</div>
      <div class="hero-logo">
        <div class="ball-big">⚽</div>
      </div>
      <h1 class="hero-title">LA LIGA</h1>
      <h2 class="hero-subtitle">Primera División Española</h2>
      <div class="season-tarjeta">
        <span class="season-label">Temporada en curso</span>
        <span class="season-value">2020 / 2021</span>
      </div>
      <p class="hero-desc">
        Gestión completa de equipos, jugadores, jornadas y clasificación
        de la liga profesional de fútbol de primera división de España.
      </p>
      <div class="hero-stats">
        <div class="stat">
          <span class="stat-num">20</span>
          <span class="stat-lbl">Equipos</span>
        </div>
        <div class="stat-separador"></div>
        <div class="stat">
          <span class="stat-num">380</span>
          <span class="stat-lbl">Partidos</span>
        </div>
        <div class="stat-separador"></div>
        <div class="stat">
          <span class="stat-num">38</span>
          <span class="stat-lbl">Jornadas</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
.inicio {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(232,0,61,0.06) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 20%, rgba(255,107,53,0.04) 0%, transparent 50%),
    var(--bg);
}

.hero {
  text-align: center;
  max-width: 560px;
  padding: 40px 20px;
}

.hero-insignia {
  display: inline-block;
  padding: 4px 14px;
  border: 1px solid var(--accent);
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 2px;
  margin-bottom: 28px;
  text-transform: uppercase;
}

.hero-logo { margin-bottom: 16px; }
.ball-big { font-size: 64px; line-height: 1; filter: drop-shadow(0 0 30px rgba(232,0,61,0.4)); }

.hero-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 90px;
  letter-spacing: 12px;
  line-height: 1;
  color: var(--text);
  margin-bottom: 4px;
}

.hero-subtitle {
  font-size: 16px;
  color: var(--text2);
  font-weight: 300;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 32px;
}

.season-tarjeta {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  background: var(--tarjeta);
  border: 1px solid var(--border);
  border-radius: 50px;
  padding: 12px 28px;
  margin-bottom: 24px;
}

.season-label {
  font-size: 12px;
  color: var(--text2);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.season-value {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 22px;
  letter-spacing: 3px;
  color: var(--gold);
}

.hero-desc {
  color: var(--text2);
  line-height: 1.7;
  font-size: 14px;
  margin-bottom: 36px;
}

.hero-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.stat-num {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 36px;
  color: var(--accent);
  line-height: 1;
}

.stat-lbl {
  font-size: 11px;
  color: var(--text3);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.stat-separador {
  width: 1px;
  height: 36px;
  background: var(--border);
}
</style>
