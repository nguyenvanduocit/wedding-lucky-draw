# Data Model: Lucky Draw Homepage

**Feature**: 001-lucky-draw-homepage
**Date**: 2025-10-20

## Overview

This document defines the data structures and state model for the lucky draw slot machine feature. The application uses client-side reactive state with no persistence layer (per Frontend-Only Architecture principle).

## State Entities

### LuckyDrawState

The primary state object managing the entire lucky draw lifecycle.

```typescript
interface LuckyDrawState {
  /**
   * Current lifecycle state of the draw
   * - idle: Initial state, ready to start
   * - drawing: Animation running indefinitely
   * - stopping: Deceleration in progress to target number
   * - stopped: Animation complete, showing final result
   */
  status: DrawStatus

  /**
   * Currently visible digits on the three drums [hundreds, tens, ones]
   * Each digit ranges 0-9
   * Updates rapidly during 'drawing' state
   * Decelerates to targetDigits during 'stopping' state
   */
  currentDigits: [number, number, number]

  /**
   * The final winning number selected when stop event triggers
   * Range: 1-320
   * null when status is 'idle' or 'drawing'
   * Set immediately when transitioning to 'stopping'
   */
  targetNumber: number | null

  /**
   * Target digits corresponding to targetNumber [hundreds, tens, ones]
   * Derived from targetNumber with leading zeros
   * Example: 42 → [0, 4, 2], 320 → [3, 2, 0]
   */
  targetDigits: [number, number, number] | null

  /**
   * Timestamp when draw started (for logging/debugging)
   * null when not drawing
   */
  startTime: number | null

  /**
   * Timestamp when stop was triggered (for logging/debugging)
   * null when not stopping
   */
  stopTime: number | null
}
```

### DrawStatus

Enumeration of valid draw states.

```typescript
type DrawStatus = 'idle' | 'drawing' | 'stopping' | 'stopped'
```

## State Transitions

```
┌──────┐
│ idle │
└──┬───┘
   │ startDraw()
   ▼
┌─────────┐
│ drawing │◄──┐
└────┬────┘   │
     │ stopDraw()  │ reset()
     ▼        │
┌──────────┐  │
│ stopping │  │
└────┬─────┘  │
     │ (after 2.5s)
     ▼        │
┌─────────┐  │
│ stopped ├──┘
└─────────┘
```

### State Transition Rules

1. **idle → drawing**
   - Trigger: `startDraw()` called
   - Actions:
     - Set `status = 'drawing'`
     - Set `startTime = Date.now()`
     - Clear `targetNumber` and `targetDigits`
     - Begin infinite number animation

2. **drawing → stopping**
   - Trigger: `stopDraw()` called
   - Actions:
     - Generate random number: `targetNumber = generateRandomNumber()`
     - Calculate `targetDigits` from `targetNumber`
     - Set `status = 'stopping'`
     - Set `stopTime = Date.now()`
     - Begin deceleration animation (2.5s)

3. **stopping → stopped**
   - Trigger: Animation completes (automatic after 2.5s)
   - Actions:
     - Set `status = 'stopped'`
     - Set `currentDigits = targetDigits`
     - Log result to console: `console.log('Winner:', targetNumber)`

4. **stopped → idle** or **drawing → idle**
   - Trigger: `reset()` called
   - Actions:
     - Set `status = 'idle'`
     - Clear all timestamps
     - Clear `targetNumber` and `targetDigits`
     - Reset `currentDigits = [0, 0, 0]`

### Invalid Transitions (Guarded)

- `startDraw()` while `status = 'drawing'` → ignored with warning
- `startDraw()` while `status = 'stopping'` → ignored with warning
- `stopDraw()` while `status !== 'drawing'` → ignored with warning

## Computed Values

### targetDigits Derivation

```typescript
function numberToDigits(num: number): [number, number, number] {
  const str = num.toString().padStart(3, '0')
  return [
    parseInt(str[0]),
    parseInt(str[1]),
    parseInt(str[2])
  ]
}

// Example: 1 → [0, 0, 1]
// Example: 42 → [0, 4, 2]
// Example: 320 → [3, 2, 0]
```

### currentDigits During Animation

During `drawing` state, digits cycle through 0-9 rapidly:

```typescript
// Simplified concept (actual implementation may use CSS animations)
function updateCurrentDigits() {
  if (status === 'drawing') {
    currentDigits = [
      (currentDigits[0] + 1) % 10,
      (currentDigits[1] + 1) % 10,
      (currentDigits[2] + 1) % 10
    ]
  }
}
```

## Validation Rules

### Number Range Validation

```typescript
function isValidDrawNumber(num: number): boolean {
  return Number.isInteger(num) && num >= 1 && num <= 320
}
```

### State Consistency Checks

```typescript
function validateState(state: LuckyDrawState): boolean {
  // targetNumber must be null in idle/drawing states
  if ((state.status === 'idle' || state.status === 'drawing') && state.targetNumber !== null) {
    return false
  }

  // targetNumber must be valid in stopping/stopped states
  if ((state.status === 'stopping' || state.status === 'stopped')) {
    if (state.targetNumber === null || !isValidDrawNumber(state.targetNumber)) {
      return false
    }
  }

  // All digits must be 0-9
  if (state.currentDigits.some(d => d < 0 || d > 9)) {
    return false
  }

  return true
}
```

## Random Number Generation

### Algorithm

```typescript
/**
 * Generate a cryptographically random integer in range [1, 320]
 * Uses Web Crypto API for fair randomization
 */
function generateRandomNumber(): number {
  const array = new Uint32Array(1)
  crypto.getRandomValues(array)

  // Map uniform random [0, 2^32-1] to range [1, 320]
  // Using modulo with rejection sampling for uniform distribution
  const maxValid = Math.floor((2**32) / 320) * 320
  let random = array[0]

  // Reject values that would cause bias
  while (random >= maxValid) {
    crypto.getRandomValues(array)
    random = array[0]
  }

  return (random % 320) + 1
}
```

## Persistence (Optional)

Per constitution, persistence is optional. If implemented:

### sessionStorage Schema

```typescript
interface StoredDrawState {
  status: DrawStatus
  currentDigits: [number, number, number]
  targetNumber: number | null
  // Timestamps not persisted (not useful across sessions)
}

const STORAGE_KEY = 'lucky-draw-state'

function saveState(state: LuckyDrawState): void {
  const stored: StoredDrawState = {
    status: state.status,
    currentDigits: state.currentDigits,
    targetNumber: state.targetNumber
  }
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored))
}

function loadState(): StoredDrawState | null {
  const item = sessionStorage.getItem(STORAGE_KEY)
  return item ? JSON.parse(item) : null
}
```

**Note**: Persistence is not required for MVP. Only implement if recovery from accidental refresh becomes a priority during testing.

## Type Definitions Summary

```typescript
// Main state types
type DrawStatus = 'idle' | 'drawing' | 'stopping' | 'stopped'

interface LuckyDrawState {
  status: DrawStatus
  currentDigits: [number, number, number]
  targetNumber: number | null
  targetDigits: [number, number, number] | null
  startTime: number | null
  stopTime: number | null
}

// Helper types
type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
type ThreeDigits = [Digit, Digit, Digit]
type DrawNumber = number // 1-320 (validated at runtime)
```

## Performance Characteristics

- **State size**: ~100 bytes (negligible memory footprint)
- **Update frequency**: Up to 60 times/second during animation (currentDigits)
- **Reactivity overhead**: Minimal (Vue 3 Proxy-based reactivity)
- **Storage overhead**: ~50 bytes if persisted (optional)

## References

- Spec: [spec.md](./spec.md) - FR-007, FR-008, FR-009
- Constitution: Principle IV (State-Driven Architecture)
- Research: [research.md](./research.md) - Section 5 (State Management Architecture)
