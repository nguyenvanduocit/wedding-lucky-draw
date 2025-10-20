<template>
  <main class="control-panel">
    <div v-if="!isOnline" class="offline-banner">
      <span class="offline-icon">⚠️</span>
      <span class="offline-text">Offline</span>
    </div>

    <div class="title-container">
      <h1 class="page-title">LuckyDraw</h1>
      <p class="page-subtitle">good luck next time</p>
    </div>

    <div class="status-display">
      <div v-if="status === 'drawing' || status === 'stopping'" class="winning-number">---</div>
      <div v-else-if="targetNumber" class="winning-number">
        {{ String(targetNumber).padStart(3, '0') }}
      </div>

      <div class="previous-numbers">
        <div v-for="slot in 8" :key="slot" class="previous-number-container">
          <div class="previous-index">{{ previousNumbers[slot - 1]?.index || '***' }}</div>
          <div class="previous-number">
            {{ previousNumbers[slot - 1]?.number !== undefined ? String(previousNumbers[slot - 1]!.number).padStart(3,
              '0') : '***' }}
          </div>
        </div>
      </div>
    </div>

    <div class="button-group">
      <button v-if="status === 'idle' || status === 'stopped'" class="control-btn control-btn--draw" @click="startDraw">
        DRAW
      </button>

      <button v-else-if="status === 'drawing'" class="control-btn control-btn--unveil" @click="stopDraw">
        UNVEIL
      </button>

      <button v-else-if="status === 'stopping'" class="control-btn control-btn--unveiling" disabled>
        UNVEILING
      </button>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useLuckyDraw } from '@/composables/useLuckyDraw'

const { status, targetNumber, isOnline, startDraw, stopDraw } = useLuckyDraw()

// Local state for previous numbers history with draw count
interface DrawHistory {
  number: number
  index: number
}

const previousNumbers = ref<DrawHistory[]>([])
const drawCount = ref(0)

// Watch for when a draw is completed (status becomes 'stopped')
watch([status, targetNumber], ([newStatus, newTarget]) => {
  if (newStatus === 'stopped' && newTarget !== null) {
    // Increment draw count
    drawCount.value++

    // Add to history with draw index
    previousNumbers.value.push({
      number: newTarget,
      index: drawCount.value
    })

    // Keep only last 4 (shift left when exceeding 4)
    if (previousNumbers.value.length > 8) {
      previousNumbers.value.shift()
    }
  }
})
</script>

<style scoped>
.control-panel {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #ffff00;
  padding: 32px;
  gap: 32px;
}

.offline-banner {
  background: #ffff00;
  color: #000;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  font-family: 'Bebas Neue', sans-serif;
  font-weight: 400;
  font-size: clamp(24px, 4vw, 32px);
  letter-spacing: 0.2em;
  border: 5px solid #000;
  box-shadow: 8px 8px 0 #000;
  animation: pulse-offline 2s infinite;
  white-space: nowrap;
}

.offline-icon {
  font-size: 32px;
}

.title-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.page-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(56px, 13vw, 110px);
  font-weight: 400;
  color: #000;
  text-align: center;
  margin: 0;
  padding: 16px;
  text-shadow: 4px 4px 0 #ff10f0;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  -webkit-text-stroke: 2px #000;
  word-break: keep-all;
  white-space: nowrap;
  overflow: hidden;
}

.page-subtitle {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(24px, 5vw, 36px);
  font-weight: 400;
  color: #000;
  text-align: center;
  margin: 0;
  padding: 0;
  text-shadow: 2px 2px 0 #00ffff;
  letter-spacing: 0.15em;
  text-transform: lowercase;
}

@keyframes pulse-offline {

  0%,
  100% {
    transform: translate(0, 0);
    box-shadow: 8px 8px 0 #000;
  }

  50% {
    transform: translate(2px, 2px);
    box-shadow: 6px 6px 0 #000;
  }
}

.status-display {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
}

.winning-number {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(96px, 20vw, 240px);
  font-weight: 700;
  color: #000;
  text-shadow: 6px 6px 0 rgba(0, 0, 0, 0.2);
  background: #00ffff;
  padding: clamp(24px, 4vw, 32px) clamp(32px, 6vw, 64px);
  border: 5px solid #000;
  box-shadow:
    inset 6px 6px 12px rgba(0, 0, 0, 0.3),
    inset -4px -4px 8px rgba(255, 255, 255, 0.1),
    6px 6px 0 #ff10f0;
  letter-spacing: 0.3em;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  white-space: nowrap;
  width: 100%;
}

.previous-numbers {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;

}

.previous-number-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.previous-index {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(16px, 3vw, 20px);
  font-weight: 400;
  color: #000;
  background: #ff10f0;
  padding: 4px 12px;
  border: 3px solid #000;
  box-shadow: 3px 3px 0 #000;
  letter-spacing: 0.1em;
  white-space: nowrap;
}

.previous-number {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(24px, 4vw, 32px);
  font-weight: 400;
  color: #000;
  text-align: center;
  background: #ffff00;
  padding: clamp(6px, 2vw, 8px) clamp(16px, 4vw, 24px);
  border: 4px solid #000;
  box-shadow: 4px 4px 0 #000;
  letter-spacing: 0.15em;
  white-space: nowrap;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.control-btn {
  height: 20px;
  min-height: 120px;
  font-size: clamp(32px, 6vw, 64px);
  font-family: 'Bebas Neue', sans-serif;
  font-weight: 400;
  border: 6px solid #000;
  cursor: pointer;
  transition: all 0.1s ease;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: #000;
  box-shadow: 10px 10px 0 #000;
  white-space: nowrap;
}

.control-btn:hover:not(:disabled) {
  transform: translate(2px, 2px);
  box-shadow: 8px 8px 0 #000;
}

.control-btn:active:not(:disabled) {
  transform: translate(4px, 4px);
  box-shadow: 6px 6px 0 #000;
}

.control-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  filter: grayscale(0.5);
}

.control-btn--draw {
  background: #00ff41;
}

.control-btn--draw:hover:not(:disabled) {
  background: #00e03a;
}

.control-btn--draw:active:not(:disabled) {
  background: #00c033;
}

.control-btn--unveil {
  background: #ff00ff;
}

.control-btn--unveil:hover:not(:disabled) {
  background: #e600e6;
}

.control-btn--unveil:active:not(:disabled) {
  background: #cc00cc;
}

.control-btn--unveiling {
  background: #cc00cc;
  opacity: 0.6;
}
</style>
