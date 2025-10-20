# Research: Lucky Draw Homepage

**Feature**: 001-lucky-draw-homepage
**Date**: 2025-10-20
**Status**: Updated for Firebase dual-screen architecture
**Last Updated**: 2025-10-20

## Overview

This document captures technical research and decisions for implementing the lucky draw slot machine animation with **dual-screen setup** (display laptop + control computer) synchronized via Firebase Firestore.

## Architecture Change Note

⚠️ **IMPORTANT**: This feature requires Firebase for real-time synchronization between display and control screens. This violates the Frontend-Only Architecture principle but is justified due to the requirement for separate physical devices.

## Research Areas

### 1. Firebase Real-Time Synchronization (NEW)

**Decision**: Firebase Firestore with VueUse `useFirestore` composable

**Rationale**:
- Dual-screen requirement mandates real-time state synchronization
- VueUse provides `useFirestore` composable that automatically syncs Vue reactive state with Firestore documents
- Firebase handles WebSocket connections, reconnection logic, and conflict resolution automatically
- Managed service (no custom backend code to maintain)
- Free tier supports this use case (minimal reads/writes during event)

**Alternatives Considered**:
- **Custom WebSocket server**: Requires hosting, deployment, SSL certificates, monitoring - significantly more complex
- **Local network peer-to-peer (WebRTC)**: Unreliable in event settings, complex NAT traversal, no persistence
- **Server-Sent Events (SSE)**: Requires custom backend, less robust than Firebase
- **Polling**: High latency (>1s), inefficient, poor UX

**Implementation Pattern**:
```typescript
// useFirebase.ts - Initialize Firebase
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCOxcnvezNtamgVRYO1W451IvqEiM2smYQ",
  authDomain: "mkpick-b9198.firebaseapp.com",
  projectId: "mkpick-b9198",
  storageBucket: "mkpick-b9198.firebasestorage.app",
  messagingSenderId: "1055222350614",
  appId: "1:1055222350614:web:324fe518e2cf44a572c637",
  measurementId: "G-DNYPZM8J0L"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export { app, db }
```

```typescript
// useLuckyDraw.ts - Sync state with Firestore
import { useFirestore } from '@vueuse/firebase/useFirestore'
import { doc } from 'firebase/firestore'
import { db } from './useFirebase'

const drawStateRef = doc(db, 'lucky-draw', 'current-state')

// Automatically syncs Vue reactive state with Firestore
const state = useFirestore(drawStateRef, {
  status: 'idle',
  currentDigits: [0, 0, 0],
  targetNumber: null,
  targetDigits: null,
  startTime: null,
  stopTime: null
})

// When state.value changes, Firestore updates automatically
// When Firestore updates, state.value updates automatically
```

**Firestore Document Structure**:
```
/lucky-draw/current-state
{
  status: "idle" | "drawing" | "stopping" | "stopped",
  currentDigits: [number, number, number],
  targetNumber: number | null,
  targetDigits: [number, number, number] | null,
  startTime: number | null,
  stopTime: number | null,
  updatedAt: serverTimestamp()
}
```

**Dependencies**:
- `firebase` (v10+): Core Firebase SDK
- `@vueuse/firebase`: VueUse utilities for Firebase integration

---

### 2. Animation Implementation Approach

**Decision**: CSS animations with Vue reactive data binding

**Rationale**:
- CSS animations leverage GPU acceleration for 60fps performance
- Vue's reactive system naturally triggers animation state changes
- CSS `@keyframes` with `animation-play-state` supports indefinite spinning + pause/resume
- No additional animation libraries needed (aligns with Simplicity First principle)
- Browser-native performance without JavaScript animation loops

**Alternatives Considered**:
- **RequestAnimationFrame JS loop**: More control but requires manual frame management, doesn't leverage GPU acceleration as efficiently, adds code complexity
- **Animation libraries (GSAP, Anime.js)**: Powerful but unnecessary dependency for this simple use case, violates Simplicity First principle
- **Canvas-based rendering**: Overkill for numeric display, harder to maintain, accessibility concerns

**Implementation Pattern**:
```typescript
// Vue composable manages state
const state = ref<'idle' | 'drawing' | 'stopping' | 'stopped'>('idle')

// CSS handles animation
.drum {
  animation: spin 0.1s linear infinite;
  animation-play-state: running; /* or paused */
}

// Deceleration via transition property
.drum.stopping {
  transition: transform 2.5s cubic-bezier(0.25, 0.1, 0.25, 1);
  transform: rotateX(calc(var(--target-digit) * 36deg));
}
```

---

### 3. Number Positioning Over Background Image

**Decision**: Absolute positioning with CSS custom properties for drum coordinates

**Rationale**:
- Background image determines layout (height: 100vh, width: auto, centered)
- Drum positions are fixed relative to background image visual
- CSS custom properties allow easy adjustment if design changes
- Position elements absolutely over background, centered with container
- Responsive scaling handled by container maintaining aspect ratio

**Alternatives Considered**:
- **SVG overlay**: More complex, not needed for simple numeric display
- **Canvas positioning**: Requires manual pixel calculations, less maintainable
- **Grid/Flexbox**: Doesn't work well for precise visual alignment with background imagery

**Implementation Pattern**:
```css
.background-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.background-image {
  height: 100%;
  width: auto;
  position: relative;
}

.drum-container {
  position: absolute;
  /* Coordinates relative to background image dimensions */
  top: 48%;  /* Adjust based on actual slot machine position */
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  gap: 20px; /* Space between drums */
}
```

---

### 4. Random Number Generation (001-320)

**Decision**: Crypto.getRandomValues() for fair randomization

**Rationale**:
- `Math.random()` is pseudorandom and can have patterns
- `crypto.getRandomValues()` provides cryptographically strong randomness
- Important for perceived fairness at wedding event
- Browser API, no dependencies
- Simple implementation for range 001-320

**Alternatives Considered**:
- **Math.random()**: Simpler but lower quality randomness, may appear biased over multiple draws
- **External randomness API**: Violates frontend-only architecture, requires network

**Implementation Pattern**:
```typescript
function generateRandomNumber(): number {
  const array = new Uint32Array(1)
  crypto.getRandomValues(array)
  // Map to range 1-320
  return (array[0] % 320) + 1
}
```

---

### 5. Deceleration Animation Timing

**Decision**: CSS cubic-bezier easing with 2.5 second duration

**Rationale**:
- `cubic-bezier(0.25, 0.1, 0.25, 1)` provides natural deceleration curve
- 2.5 seconds is middle of 2-4 second spec range
- CSS transitions handle smooth interpolation automatically
- Each drum can animate independently to its target digit
- Perceived as "slowing down" rather than linear stop

**Alternatives Considered**:
- **Linear timing**: Feels mechanical and unnatural
- **Ease-out**: Too abrupt at the end
- **JavaScript easing**: Adds complexity without benefit
- **Spring animations**: Overshoot would be confusing for final number display

**Implementation Details**:
- Each drum rotates through 0-9 repeatedly during spin
- On stop: calculate shortest path to target digit
- Apply CSS transition to smoothly rotate to final position
- All three drums decelerate simultaneously but independently

---

### 6. State Management Architecture

**Decision**: Firebase Firestore + VueUse `useFirestore` composable

**Rationale**:
- **Firebase Firestore** is source of truth for state (synced across display and control screens)
- **VueUse `useFirestore`** automatically binds Firestore document to Vue reactive state
- All state in one Firestore document for atomic updates
- No Pinia/Vuex needed - VueUse handles synchronization
- Real-time updates via Firebase WebSocket
- Aligns with State-Driven Architecture principle

**State Structure** (Firestore document):
```typescript
// Firestore path: /lucky-draw/current-state
interface LuckyDrawState {
  status: 'idle' | 'drawing' | 'stopping' | 'stopped'
  currentDigits: [number, number, number]  // Currently displayed
  targetNumber: number | null               // Final result (001-320)
  targetDigits: [number, number, number] | null
  startTime: number | null                  // For logging
  stopTime: number | null
  updatedAt: FieldValue                     // Firebase server timestamp
}
```

**Alternatives Considered**:
- **Vuex/Pinia with manual sync**: More boilerplate, manual conflict resolution
- **Component-local state**: Cannot sync across devices
- **Multiple Firestore documents**: Atomic updates harder, more complex
- **Firebase Realtime Database**: Firestore has better offline support and querying

---

### 7. Edge Case Handling

**Decision**: Debounce state transitions with guard clauses

**Rationale**:
- Prevent rapid start/stop from causing race conditions
- Ignore events during invalid states
- Log all state transitions for debugging
- Simple guard pattern, no complex state machine library needed

**Implementation Pattern**:
```typescript
function startDraw() {
  if (state.status !== 'idle' && state.status !== 'stopped') {
    console.warn('Cannot start: already drawing or stopping')
    return
  }
  state.status = 'drawing'
  console.log('Draw started')
}

function stopDraw() {
  if (state.status !== 'drawing') {
    console.warn('Cannot stop: not currently drawing')
    return
  }
  state.targetNumber = generateRandomNumber()
  state.status = 'stopping'
  console.log('Draw stopping, target:', state.targetNumber)

  // After animation completes
  setTimeout(() => {
    state.status = 'stopped'
    console.log('Draw complete:', state.targetNumber)
  }, 2500) // Match CSS transition duration
}
```

---

## Performance Considerations

### Animation Performance

- **CSS animations** run on compositor thread (60fps achievable)
- **will-change: transform** hint to browser for optimization
- **Transform-based rotation** (not position changes) for GPU acceleration
- Limit repaints by isolating animation to drum elements only

### Asset Loading

- Background image is largest asset (~200-500KB estimated)
- Preload critical image in HTML head
- Consider WebP format with JPG fallback for size optimization
- Lazy loading not applicable (single page, single large asset)

---

## Accessibility Considerations

**Note**: This is a visual display for a wedding event, but basic accessibility should be maintained:

- Semantic HTML (use `<main>`, `<section>`)
- ARIA labels for screen readers describing the draw state
- Keyboard controls for start/stop (if interactive)
- Sufficient color contrast for numbers
- Consider reduced-motion media query (pause animations if user prefers)

---

## Testing Strategy

Per Constitution V (Event-Focused Reliability):

1. **Dual-screen synchronization testing** (mandatory - NEW)
   - Test on actual hardware setup (display laptop + control device)
   - Verify <100ms sync latency between screens
   - Test Firebase connection loss and reconnection
   - Validate state consistency after network interruption
   - Test simultaneous control actions from both screens (conflict resolution)

2. **Manual testing on target hardware**
   - Test actual display screen/projector
   - Verify image scaling and positioning
   - Confirm 60fps animation smoothness
   - Test rapid start/stop scenarios
   - Validate random number distribution (run 50+ draws)

3. **Browser compatibility testing**
   - Chrome (primary)
   - Safari (macOS/iOS)
   - Firefox (backup)

4. **Edge case validation**
   - Stop immediately after start
   - Rapid repeated start/stop
   - Page refresh during animation
   - Window resize during animation
   - Firebase offline → online transition
   - Both screens loaded at different times

---

## Dependencies Summary

**Two new dependencies required for Firebase integration**:

1. **`firebase`** (v10+)
   - Core Firebase SDK
   - Provides Firestore, Analytics, Auth modules
   - ~40KB gzipped for Firestore only
   - Install: `bun add firebase`

2. **`@vueuse/firebase`**
   - VueUse utilities for Firebase integration
   - Provides `useFirestore` composable for automatic binding
   - ~5KB additional
   - Install: `bun add @vueuse/firebase`

**Existing project stack**:
- Vue 3 (reactive system, composition API)
- TypeScript (type safety)
- Vite (build, dev server)
- Browser APIs (crypto.getRandomValues, CSS animations)

**Note**: While this adds dependencies, Firebase is a managed Backend-as-a-Service that eliminates the need for custom backend code, hosting, and infrastructure. The complexity tradeoff is justified by the dual-screen requirement.

---

## Next Steps

Proceed to Phase 1:
1. Define data model (`data-model.md`)
2. Document component contracts (`contracts/`)
3. Create developer quickstart (`quickstart.md`)
4. Update agent context
