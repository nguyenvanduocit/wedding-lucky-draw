/**
 * Lucky Draw State Management Composable
 *
 * Manages the lucky draw state with real-time Firebase Firestore synchronization.
 * Uses VueUse's useFirestore to automatically sync Vue reactive state with Firestore.
 */

import { computed, watch, onMounted } from 'vue'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { useFirestore } from '@vueuse/firebase/useFirestore'
import { useNetwork } from '@vueuse/core'
import { db } from './useFirebase'

// TypeScript interfaces
export type DrawStatus = 'idle' | 'drawing' | 'stopping' | 'stopped'

export interface LuckyDrawState {
  status: DrawStatus
  currentDigits: [number, number, number]
  targetNumber: number | null
  targetDigits: [number, number, number] | null
  startTime: number | null
  stopTime: number | null
}

// Firestore document reference
const drawStateRef = doc(db, 'lucky-draw', 'current-state')

// Default initial state
const initialState: LuckyDrawState = {
  status: 'idle',
  currentDigits: [0, 0, 0],
  targetNumber: null,
  targetDigits: null,
  startTime: null,
  stopTime: null,
}

/**
 * Initialize Firestore document if it doesn't exist
 */
async function initializeFirestoreDocument() {
  try {
    const docSnap = await getDoc(drawStateRef)

    if (!docSnap.exists()) {
      console.log('Firestore document does not exist, creating initial state...')
      await setDoc(drawStateRef, initialState)
      console.log('Firestore document created successfully')
    } else {
      console.log('Firestore document already exists')
    }
  } catch (error) {
    console.error('Error initializing Firestore document:', error)
  }
}

// Initialize the document on module load
initializeFirestoreDocument()

/**
 * useLuckyDraw Composable
 *
 * Provides reactive state management for the lucky draw feature with
 * automatic Firebase Firestore synchronization.
 */
export function useLuckyDraw() {
  // Sync Vue state with Firestore using VueUse
  // @ts-expect-error - VueUse Firebase type mismatch, runtime works correctly
  const state = useFirestore<LuckyDrawState>(drawStateRef, initialState)

  // Network connectivity detection
  const { isOnline } = useNetwork()

  // Data validation: watch for corrupted state and reset if needed
  watch(
    state,
    (newState) => {
      if (!newState) return

      // Validate state structure
      const validStatuses: DrawStatus[] = ['idle', 'drawing', 'stopping', 'stopped']
      if (!validStatuses.includes(newState.status)) {
        console.warn('Corrupted state detected: invalid status', newState.status)
        reset()
        return
      }

      // Validate currentDigits
      if (
        !Array.isArray(newState.currentDigits) ||
        newState.currentDigits.length !== 3 ||
        !newState.currentDigits.every((d) => typeof d === 'number' && d >= 0 && d <= 9)
      ) {
        console.warn('Corrupted state detected: invalid currentDigits', newState.currentDigits)
        reset()
        return
      }

      // Validate targetNumber if present
      if (
        newState.targetNumber !== null &&
        (typeof newState.targetNumber !== 'number' ||
          newState.targetNumber < 1 ||
          newState.targetNumber > 320)
      ) {
        console.warn('Corrupted state detected: invalid targetNumber', newState.targetNumber)
        reset()
      }
    },
    { deep: true },
  )

  // Computed properties for convenience
  const status = computed(() => state.value?.status || 'idle')
  const currentDigits = computed(
    () => (state.value?.currentDigits || [0, 0, 0]) as [number, number, number],
  )
  const targetNumber = computed(() => state.value?.targetNumber || null)
  const targetDigits = computed(() => state.value?.targetDigits || null)

  // State queries
  const isIdle = computed(() => status.value === 'idle')
  const isDrawing = computed(() => status.value === 'drawing')
  const isStopping = computed(() => status.value === 'stopping')
  const isStopped = computed(() => status.value === 'stopped')

  const canStart = computed(() => status.value === 'idle' || status.value === 'stopped')
  const canStop = computed(() => status.value === 'drawing')

  // Helper functions
  function generateRandomNumber(): number {
    const array = new Uint32Array(1)
    crypto.getRandomValues(array)

    // Rejection sampling for uniform distribution
    const maxValid = Math.floor(2 ** 32 / 320) * 320
    let random: number = array[0]!

    while (random >= maxValid) {
      crypto.getRandomValues(array)
      random = array[0]!
    }

    return (random % 320) + 1
  }

  function numberToDigits(num: number): [number, number, number] {
    const str = num.toString().padStart(3, '0')
    return [parseInt(str[0]!), parseInt(str[1]!), parseInt(str[2]!)]
  }

  function canTransitionTo(from: DrawStatus, to: DrawStatus): boolean {
    const validTransitions: Record<DrawStatus, DrawStatus[]> = {
      idle: ['drawing'],
      drawing: ['stopping', 'idle'],
      stopping: ['stopped'],
      stopped: ['idle', 'drawing'],
    }

    if (!validTransitions[from].includes(to)) {
      console.warn(`Invalid transition from ${from} to ${to}`)
      return false
    }

    return true
  }

  // Actions
  async function startDraw() {
    if (!canStart.value) {
      console.warn('Cannot start: already drawing or stopping')
      return
    }

    if (!canTransitionTo(status.value, 'drawing')) {
      return
    }

    // Generate winning number immediately when start is clicked
    const winningNumber = generateRandomNumber()
    const digits = numberToDigits(winningNumber)

    // Update Firestore directly for reliability
    const newState = {
      status: 'drawing' as DrawStatus,
      currentDigits: state.value?.currentDigits || ([0, 0, 0] as [number, number, number]),
      startTime: Date.now(),
      targetNumber: winningNumber,
      targetDigits: digits,
      stopTime: null,
    }

    try {
      await setDoc(drawStateRef, newState)
      console.log('Draw started with predetermined number:', winningNumber)
    } catch (error) {
      console.error('Error updating Firestore in startDraw:', error)
    }
  }

  async function stopDraw() {
    if (!canStop.value) {
      console.warn('Cannot stop: not currently drawing')
      return
    }

    if (!canTransitionTo(status.value, 'stopping')) {
      return
    }

    // Use the predetermined winning number from state
    const winningNumber = state.value?.targetNumber
    const digits = state.value?.targetDigits

    if (!winningNumber || !digits) {
      console.error('No predetermined winning number found')
      return
    }

    // Update Firestore directly
    const stoppingState = {
      status: 'stopping' as DrawStatus,
      currentDigits: state.value?.currentDigits || ([0, 0, 0] as [number, number, number]),
      targetNumber: winningNumber,
      targetDigits: digits,
      startTime: state.value?.startTime || null,
      stopTime: Date.now(),
    }

    try {
      await setDoc(drawStateRef, stoppingState)
      console.log('Draw stopping, revealing predetermined number:', winningNumber)
    } catch (error) {
      console.error('Error updating Firestore in stopDraw:', error)
      return
    }

    // After deceleration animation (2500ms), transition to stopped
    setTimeout(async () => {
      if (state.value?.status === 'stopping') {
        const stoppedState = {
          ...stoppingState,
          status: 'stopped' as DrawStatus,
          currentDigits: digits,
        }

        try {
          await setDoc(drawStateRef, stoppedState)
          console.log('Draw complete:', winningNumber)
        } catch (error) {
          console.error('Error updating Firestore to stopped state:', error)
        }
      }
    }, 6000)
  }

  async function reset() {
    const resetState = {
      ...initialState,
      status: 'idle' as DrawStatus,
    }

    try {
      await setDoc(drawStateRef, resetState)
      console.log('Draw reset to idle')
    } catch (error) {
      console.error('Error resetting Firestore:', error)
    }
  }

  return {
    // State
    state: computed(() => state.value),
    status,
    currentDigits,
    targetNumber,
    targetDigits,

    // State queries
    isIdle,
    isDrawing,
    isStopping,
    isStopped,
    canStart,
    canStop,

    // Network status
    isOnline,

    // Actions
    startDraw,
    stopDraw,
    reset,
  }
}
