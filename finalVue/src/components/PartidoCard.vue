<template>
  <div class="partido-tarjeta tarjeta">
    <!-- Partido ya jugado -->
    <template v-if="hasScore">
      <div class="partido-jugado">
        <span class="team">{{ match.team1 }}</span>
        <span class="score-box">
          <span class="score-num">{{ match.score[0] }}</span>
          <span class="score-sep">–</span>
          <span class="score-num">{{ match.score[1] }}</span>
        </span>
        <span class="team">{{ match.team2 }}</span>
      </div>
    </template>

    <!-- Partido no jugado — inputs resultado -->
    <template v-else>
      <div class="partido-pendiente">
        <span class="team">{{ match.team1 }}</span>
        <div class="inputs-score">
          <input
            v-model.number="g1"
            type="number"
            min="0"
            class="score-input control-formulario"
            placeholder="0"
          />
          <span class="score-sep">–</span>
          <input
            v-model.number="g2"
            type="number"
            min="0"
            class="score-input control-formulario"
            placeholder="0"
          />
        </div>
        <span class="team">{{ match.team2 }}</span>
        <button
          class="boton boton-exito boton-guardar"
          :disabled="g1 === null || g2 === null || g1 === '' || g2 === ''"
          @click="guardar"
        >
          Guardar
        </button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  match: { type: Object, required: true },
})
const emit = defineEmits(['guardar-resultado'])

const g1 = ref('')
const g2 = ref('')

const hasScore = computed(() => Array.isArray(props.match.score))

function guardar() {
  if (g1.value === '' || g2.value === '') return
  emit('guardar-resultado', {
    match: props.match,
    score: [Number(g1.value), Number(g2.value)],
  })
}
</script>

<style scoped>
.partido-tarjeta {
  padding: 16px 20px;
}

.partido-jugado,
.partido-pendiente {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.team {
  font-size: 14px;
  font-weight: 600;
  flex: 1;
}

.partido-jugado .team:last-of-type { text-align: right; }

.score-box {
  display: flex;
  align-items: center;
  gap: 8px;
}

.score-num {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 26px;
  color: var(--accent);
  min-width: 24px;
  text-align: center;
}

.score-sep {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 22px;
  color: var(--text3);
}

.inputs-score {
  display: flex;
  align-items: center;
  gap: 8px;
}

.score-input {
  width: 56px;
  text-align: center;
  font-family: 'Bebas Neue', sans-serif;
  font-size: 20px;
  padding: 6px 8px;
}

.boton-guardar { margin-left: auto; }
</style>
