/**
 * Contract: useLuckyDraw Composable
 *
 * Central state management composable for the lucky draw feature.
 * Manages draw lifecycle, random number generation, and state transitions.
 *
 * Feature: 001-lucky-draw-homepage
 * References: data-model.md, spec.md FR-003 through FR-009
 */

export type DrawStatus = 'idle' | 'drawing' | 'stopping' | 'stopped'

export interface LuckyDrawState {
  /** Current lifecycle state */
  status: DrawStatus

  /** Currently visible digits [hundreds, tens, ones], each 0-9 */
  currentDigits: [number, number, number]

  /** Final winning number (1-320), null when not applicable */
  targetNumber: number | null

  /** Target digits derived from targetNumber */
  targetDigits: [number, number, number] | null

  /** Timestamp when draw started (for logging) */
  startTime: number | null

  /** Timestamp when stop was triggered (for logging) */
  stopTime: number | null
}

export interface UseLuckyDrawReturn {
  // ===== Reactive State =====

  /** Main state object (reactive) */
  state: Readonly<Ref<LuckyDrawState>>

  /** Convenience computed for current status */
  status: ComputedRef<DrawStatus>

  /** Convenience computed for current visible digits */
  currentDigits: ComputedRef<[number, number, number]>

  /** Convenience computed for target number */
  targetNumber: ComputedRef<number | null>

  // ===== State Queries =====

  /** True if status === 'idle' */
  isIdle: ComputedRef<boolean>

  /** True if status === 'drawing' */
  isDrawing: ComputedRef<boolean>

  /** True if status === 'stopping' */
  isStopping: ComputedRef<boolean>

  /** True if status === 'stopped' */
  isStopped: ComputedRef<boolean>

  /** True if a draw can be started (status is idle or stopped) */
  canStart: ComputedRef<boolean>

  /** True if a draw can be stopped (status is drawing) */
  canStop: ComputedRef<boolean>

  // ===== Actions =====

  /**
   * Start the lucky draw animation
   *
   * Precondition: status must be 'idle' or 'stopped'
   * Postcondition: status becomes 'drawing', digits begin animating
   *
   * Side effects:
   * - Sets startTime to current timestamp
   * - Clears targetNumber and targetDigits
   * - Logs to console
   *
   * @throws {Error} if called in invalid state (drawing or stopping)
   */
  startDraw: () => void

  /**
   * Stop the draw and select winning number
   *
   * Precondition: status must be 'drawing'
   * Postcondition: status becomes 'stopping', deceleration begins
   *
   * Side effects:
   * - Generates random targetNumber (1-320)
   * - Calculates targetDigits
   * - Sets stopTime to current timestamp
   * - Schedules transition to 'stopped' after 2500ms
   * - Logs to console
   *
   * @throws {Error} if called in invalid state (not drawing)
   */
  stopDraw: () => void

  /**
   * Reset to idle state
   *
   * Precondition: none (can be called from any state)
   * Postcondition: status becomes 'idle', all state cleared
   *
   * Side effects:
   * - Clears all timestamps
   * - Resets currentDigits to [0, 0, 0]
   * - Clears targetNumber and targetDigits
   * - Cancels any pending transitions
   * - Logs to console
   */
  reset: () => void
}

/**
 * Composable factory function
 *
 * Usage:
 * ```typescript
 * const { state, startDraw, stopDraw, reset } = useLuckyDraw()
 * ```
 *
 * @returns {UseLuckyDrawReturn} Reactive state and action methods
 */
export function useLuckyDraw(): UseLuckyDrawReturn

// ===== Internal Utilities (not exported) =====

/**
 * Generate cryptographically random number in range [1, 320]
 * Uses rejection sampling to ensure uniform distribution
 */
function generateRandomNumber(): number

/**
 * Convert number to three-digit array with leading zeros
 * Examples: 1 → [0,0,1], 42 → [0,4,2], 320 → [3,2,0]
 */
function numberToDigits(num: number): [number, number, number]

/**
 * Validate that a number is in valid draw range
 */
function isValidDrawNumber(num: number): boolean

/**
 * Guard function to prevent invalid state transitions
 * Logs warning and returns false if transition is invalid
 */
function canTransitionTo(from: DrawStatus, to: DrawStatus): boolean
