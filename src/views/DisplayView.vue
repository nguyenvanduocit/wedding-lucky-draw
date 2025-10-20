<template>
  <main class="lucky-draw-display">
    <div v-if="!isOnline" class="offline-indicator">
      <span class="offline-dot"></span>
      <span>Offline</span>
    </div>
    <div ref="backgroundContainer" class="background-container">
      <video
        autoplay
        loop
        muted
        playsinline
        poster="@/assets/bg-static.jpg"
        class="background-video"
      >
        <source src="@/assets/bg-video.mp4" type="video/mp4" />
      </video>
      <LuckyDrawMachine
        :current-digits="currentDigits"
        :target-digits="targetDigits"
        :status="status"
        :scale-factor="scaleFactor"
      />
    </div>
  </main>
</template>

<script setup lang="ts">
import { useLuckyDraw } from '@/composables/useLuckyDraw'
import LuckyDrawMachine from '@/components/LuckyDrawMachine.vue'
import { useElementSize } from '@vueuse/core'
import { computed, useTemplateRef } from 'vue'

// Import composable (read-only mode - display doesn't trigger actions)
const { currentDigits, targetDigits, status, isOnline } = useLuckyDraw()

// Track background container size
const backgroundContainer = useTemplateRef('backgroundContainer')
const { width: containerWidth, height: containerHeight } = useElementSize(backgroundContainer)

// Original image dimensions
const IMAGE_WIDTH = 2500
const IMAGE_HEIGHT = 4500
const IMAGE_ASPECT_RATIO = IMAGE_WIDTH / IMAGE_HEIGHT

// Calculate actual displayed image dimensions (considering object-fit: contain)
const displayedImageDimensions = computed(() => {
  const containerAspectRatio = containerWidth.value / containerHeight.value

  let imageWidth: number
  let imageHeight: number

  if (containerAspectRatio > IMAGE_ASPECT_RATIO) {
    // Container is wider than image - image height fills container
    imageHeight = containerHeight.value
    imageWidth = imageHeight * IMAGE_ASPECT_RATIO
  } else {
    // Container is taller than image - image width fills container
    imageWidth = containerWidth.value
    imageHeight = imageWidth / IMAGE_ASPECT_RATIO
  }

  return { width: imageWidth, height: imageHeight }
})

// Calculate scale factor relative to original image size
const scaleFactor = computed(() => {
  return displayedImageDimensions.value.width / IMAGE_WIDTH
})
</script>

<style scoped>
.lucky-draw-display {
  margin: 0;
  padding: 0;
  overflow: hidden;
  width: 100vw;
  height: 100vh;
  position: relative;
}

.offline-indicator {
  position: fixed;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 152, 0, 0.95);
  color: white;
  padding: 0.75rem 1.25rem;
  border-radius: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.875rem;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  animation: pulse-offline 2s infinite;
}

.offline-dot {
  width: 0.5rem;
  height: 0.5rem;
  background: white;
  border-radius: 50%;
  animation: blink 1s infinite;
}

@keyframes pulse-offline {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}

.background-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  position: relative;
}

.background-video {
  height: 100%;
  width: auto;
  display: block;
  object-fit: contain;
}
</style>
