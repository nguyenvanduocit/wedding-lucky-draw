<template>
  <div class="digit-container" :style="{
    '--scale-factor': scaleFactor,
  }">
    <div v-for="(digit, index) in displayDigits" :key="index" class="digit">
      {{ digit }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { type PropType, ref, watch, onUnmounted } from 'vue'
import type { DrawStatus } from '@/composables/useLuckyDraw'

// Props
const props = defineProps({
  currentDigits: {
    type: Array as unknown as PropType<[number, number, number]>,
    required: true,
  },
  targetDigits: {
    type: Array as unknown as PropType<[number, number, number] | null>,
    default: null,
  },
  status: {
    type: String as PropType<DrawStatus>,
    required: true,
  },
  scaleFactor: {
    type: Number,
    required: true,
  },
})

// Digits to display
const displayDigits = ref<[number, number, number]>([...props.currentDigits])

// Track which digits are revealed
const revealedDigits = ref<[boolean, boolean, boolean]>([false, false, false])

// Counter for cycling through numbers
let counter = 0

// Animation interval
let animationInterval: ReturnType<typeof setInterval> | null = null
let revealTimeouts: ReturnType<typeof setTimeout>[] = []

// Start cycling number animation
function startRandomAnimation() {
  stopAnimation()
  revealedDigits.value = [false, false, false]
  counter = 0

  animationInterval = setInterval(() => {
    counter++
    const newDigits: [number, number, number] = [...displayDigits.value]

    for (let i = 0; i < 3; i++) {
      if (!revealedDigits.value[i]) {
        newDigits[i] = counter % 10
      }
    }

    displayDigits.value = newDigits
  }, 100)
}

// Stop animation
function stopAnimation() {
  if (animationInterval) {
    clearInterval(animationInterval)
    animationInterval = null
  }

  revealTimeouts.forEach(timeout => clearTimeout(timeout))
  revealTimeouts = []
}

// Reveal digits from right to left
function revealDigitsSequentially() {
  if (!props.targetDigits) return

  // Reveal right digit (index 2) immediately
  revealedDigits.value[2] = true
  displayDigits.value[2] = props.targetDigits[2]

  // Reveal middle digit (index 1) after 3 seconds
  const timeout1 = setTimeout(() => {
    if (props.targetDigits) {
      revealedDigits.value[1] = true
      displayDigits.value[1] = props.targetDigits[1]
    }
  }, 3000)
  revealTimeouts.push(timeout1)

  // Reveal left digit (index 0) after 6 seconds
  const timeout2 = setTimeout(() => {
    if (props.targetDigits) {
      revealedDigits.value[0] = true
      displayDigits.value[0] = props.targetDigits[0]
    }
  }, 6000)
  revealTimeouts.push(timeout2)
}

// Watch status changes
watch(
  () => props.status,
  (newStatus) => {
    if (newStatus === 'drawing') {
      startRandomAnimation()
    } else if (newStatus === 'stopping') {
      revealDigitsSequentially()
    } else if (newStatus === 'stopped') {
      stopAnimation()
      if (props.targetDigits) {
        revealedDigits.value = [true, true, true]
        displayDigits.value = [...props.targetDigits]
      }
    } else {
      stopAnimation()
      revealedDigits.value = [false, false, false]
      displayDigits.value = [...props.currentDigits]
    }
  }
)

// Cleanup on unmount
onUnmounted(() => {
  stopAnimation()
})
</script>

<style scoped>
.digit-container {
  position: absolute;
  top: 46.5%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  gap: calc(75px * var(--scale-factor));
  z-index: 10;
}

.digit {
  width: calc(300px * var(--scale-factor));
  height: calc(450px * var(--scale-factor));
  font-size: calc(300px * var(--scale-factor));
  font-weight: 400;
  color: #222;
  font-family: 'Alfa Slab One', sans-serif;
  text-shadow: calc(8px * var(--scale-factor)) calc(8px * var(--scale-factor)) calc(15px * var(--scale-factor)) rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
