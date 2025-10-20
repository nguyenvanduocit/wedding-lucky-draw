# Component Contract: HomeView.vue

**Type**: View Component (Route-level)
**Path**: `src/views/HomeView.vue`
**Feature**: 001-lucky-draw-homepage

## Purpose

Main page component for the lucky draw homepage. Renders the background image-based layout with slot machine drums displaying animated numbers. Manages the complete draw lifecycle from idle through drawing to final result.

## Props

None (route-level component)

## Emits

None (no parent component)

## Composables Used

- `useLuckyDraw()` - State management and draw logic

## Template Structure

```vue
<template>
  <main class="lucky-draw-page">
    <!-- Background container: height 100vh, centered -->
    <div class="background-container">
      <!-- Background image: height 100%, width auto -->
      <img
        src="@/assets/bg-static.jpg"
        alt="Wedding Lucky Draw"
        class="background-image"
      />

      <!-- Drum display: absolutely positioned over slot machine visual -->
      <div class="drum-container">
        <!-- Three drums for hundreds, tens, ones -->
        <div
          v-for="(digit, index) in currentDigits"
          :key="index"
          class="drum"
          :class="drumClasses(index)"
          :style="drumStyles(index, digit)"
        >
          <!-- Current digit display -->
          <span class="digit">{{ digit }}</span>
        </div>
      </div>

      <!-- Optional: Control buttons for testing/development -->
      <div v-if="showControls" class="controls">
        <button @click="startDraw" :disabled="!canStart">Start</button>
        <button @click="stopDraw" :disabled="!canStop">Stop</button>
        <button @click="reset">Reset</button>
      </div>
    </div>
  </main>
</template>
```

## Script Structure

```typescript
<script setup lang="ts">
import { useLuckyDraw } from '@/composables/useLuckyDraw'
import { computed } from 'vue'

const {
  currentDigits,
  targetDigits,
  status,
  canStart,
  canStop,
  startDraw,
  stopDraw,
  reset
} = useLuckyDraw()

// Show controls in development mode
const showControls = import.meta.env.DEV

// Compute CSS classes for each drum based on state
function drumClasses(index: number) {
  return {
    'drum--drawing': status.value === 'drawing',
    'drum--stopping': status.value === 'stopping',
    'drum--stopped': status.value === 'stopped'
  }
}

// Compute CSS custom properties for animation
function drumStyles(index: number, currentDigit: number) {
  if (status.value === 'stopping' && targetDigits.value) {
    return {
      '--target-digit': targetDigits.value[index]
    }
  }
  return {}
}
</script>
```

## Styling Requirements

```scss
<style scoped>
.lucky-draw-page {
  margin: 0;
  padding: 0;
  overflow: hidden;
}

.background-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  position: relative;
}

.background-image {
  height: 100%;
  width: auto;
  display: block;
}

.drum-container {
  position: absolute;
  /* Adjust these coordinates based on actual slot machine position in image */
  top: 48%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  gap: 2rem; /* Spacing between drums */
}

.drum {
  width: 4rem; /* Adjust based on design */
  height: 6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  font-weight: bold;
  color: #333; /* Adjust for visibility */
  will-change: transform; /* Performance hint */
}

/* Drawing state: infinite spin animation */
.drum--drawing {
  animation: spin 0.1s linear infinite;
}

/* Stopping state: smooth deceleration to target */
.drum--stopping {
  animation: none;
  transition: transform 2.5s cubic-bezier(0.25, 0.1, 0.25, 1);
  transform: rotateX(calc(var(--target-digit) * 36deg));
}

/* Spin animation keyframes */
@keyframes spin {
  from {
    transform: rotateX(0deg);
  }
  to {
    transform: rotateX(360deg);
  }
}

/* Development controls */
.controls {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 1rem;
}

.controls button {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  cursor: pointer;
}

.controls button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
```

## Behavior Specification

### Lifecycle Hooks

```typescript
// On component mount
onMounted(() => {
  // Optional: Load persisted state from sessionStorage
  // Optional: Add keyboard event listeners for controls
})

// On component unmount
onUnmounted(() => {
  // Optional: Save state to sessionStorage
  // Optional: Clean up event listeners
})
```

### Event Handlers

**startDraw()**
- Validates canStart before calling composable
- Initiated by: button click (dev), keyboard (optional), external trigger

**stopDraw()**
- Validates canStop before calling composable
- Initiated by: button click (dev), keyboard (optional), external trigger

**reset()**
- Can be called from any state
- Initiated by: button click (dev), keyboard (optional)

### Animation Coordination

1. **Drawing state**: CSS animation runs on `.drum--drawing` class
2. **Stopping state**: Remove animation, apply transition to target digit
3. **Stopped state**: Maintain final position, no animation

## Accessibility

```vue
<!-- Add ARIA attributes -->
<div
  class="drum-container"
  role="status"
  :aria-label="`Current number: ${currentDigits.join('')}`"
>
```

```vue
<!-- Reduced motion support -->
<style scoped>
@media (prefers-reduced-motion: reduce) {
  .drum--drawing {
    animation: none;
  }
  .drum--stopping {
    transition-duration: 0.5s; /* Faster for reduced motion */
  }
}
</style>
```

## Performance Optimizations

- `will-change: transform` on `.drum` elements
- Use CSS transforms (GPU-accelerated) not position changes
- Limit JavaScript reactivity updates to state changes only
- Debounce rapid button clicks with disabled states

## Testing Checklist

- [ ] Background image scales correctly (height 100vh, width auto)
- [ ] Drum positions align with slot machine visual
- [ ] Spin animation runs smoothly at 60fps during drawing
- [ ] Deceleration animation completes in 2.5 seconds
- [ ] Final number matches targetNumber from composable
- [ ] Console logs show correct winning number
- [ ] Start button disabled when not in idle/stopped state
- [ ] Stop button disabled when not in drawing state
- [ ] Reset works from any state
- [ ] Rapid clicking doesn't cause race conditions
- [ ] Reduced motion preference is respected
- [ ] Works on target display hardware

## Dependencies

- `@/composables/useLuckyDraw` - State management
- `@/assets/bg-static.jpg` - Background image asset
- Vue 3 Composition API (ref, computed, onMounted, etc.)

## Success Criteria

- SC-001: Background fills 100% viewport height ✓
- SC-002: Smooth 60fps animations ✓
- SC-003: 2.5s deceleration feels natural ✓
- SC-004: Final number clearly readable ✓
- SC-005: Console logging within 100ms ✓
- SC-006: Works on desktop and mobile ✓
- SC-007: Full draw cycle completes without errors ✓
