# Implementation Plan: Lucky Draw Homepage

**Branch**: `001-lucky-draw-homepage` | **Date**: 2025-10-20 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-lucky-draw-homepage/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implement an interactive lucky draw system for a wedding event with **dual-screen setup**: a display screen (laptop) showing slot machine animation and a control screen (separate computer) for triggering start/stop events. The system features real-time synchronization via Firebase Firestore, displaying a 3-digit number (001-320). The display layout is based on a background image (bg-static.jpg) with height filling the screen and auto-width. Numbers spin indefinitely until a stop event triggers random selection and gradual deceleration to reveal the winning number.

## Technical Context

**Language/Version**: TypeScript (strict mode) with Vue 3 Composition API
**Primary Dependencies**: Vue 3, Vue Router, Vite with rolldown-vite, Firebase (Firestore + Analytics), VueUse (Firebase utilities)
**Storage**: Firebase Firestore for real-time state synchronization between display and control screens
**Testing**: Manual testing on target hardware, dual-screen synchronization testing
**Target Platform**: Modern web browsers (Chrome/Safari/Firefox), dual-screen setup (display laptop + control device)
**Project Type**: Dual-screen web application with Firebase Backend-as-a-Service (BaaS)
**Performance Goals**: 60fps animations, <100ms Firebase sync latency, <100ms response to user events, smooth deceleration over 2-4 seconds
**Constraints**: Requires internet connectivity for Firebase sync, visual accuracy to background image
**Scale/Scope**: Two screens (display + control), 2-3 components, Firebase state management, 320 possible outcomes

**Firebase Configuration**:
- Project ID: `mkpick-b9198`
- Auth Domain: `mkpick-b9198.firebaseapp.com`
- Firestore: Real-time state synchronization
- Analytics: Optional usage tracking

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Principle I: Simplicity First** ✅
- No utility/helper functions planned
- Direct implementation in Vue components
- State management via VueUse Firebase utilities (proven library pattern)
- No custom design patterns beyond Vue composition API + VueUse

**Principle II: Frontend-Only Architecture** ⚠️ **VIOLATION - JUSTIFIED**
- **Violation**: Uses Firebase Firestore (Backend-as-a-Service)
- **Justification**: Dual-screen requirement necessitates real-time synchronization between separate physical devices
- **Why necessary**: Display screen (laptop) and control screen (separate computer) must stay synchronized in real-time during the wedding event
- **Simpler alternative rejected**: Local-only state cannot sync across separate devices; custom WebSocket server would be more complex than Firebase BaaS
- **Mitigation**: Firebase is managed BaaS (no custom backend code to maintain), offline graceful degradation implemented

**Principle III: Visual Polish & User Experience** ✅
- 60fps animation target specified in success criteria
- Background image sizing is primary layout constraint
- Smooth deceleration animation (2-4 seconds)
- Numbers positioned precisely over slot machine drums
- Edge cases documented for state transitions
- Firebase sync latency <100ms maintains smooth UX

**Principle IV: State-Driven Architecture** ✅
- Explicit states: idle, drawing, stopping, stopped
- State transitions controlled by start/stop events via Firebase
- Random selection occurs at stop event (deterministic timing)
- State changes logged to console (FR-006)
- Firebase Firestore provides source of truth for state synchronization

**Principle V: Event-Focused Reliability** ✅
- Edge cases identified including Firebase connection loss
- Manual testing required on target hardware (dual-screen setup)
- Graceful handling of rapid state changes documented
- Firebase auto-reconnection for network recovery
- Clear console logging for debugging

**Gate Result**: ⚠️ **CONDITIONAL PASS** - One violation (Principle II) justified in Complexity Tracking section below

## Project Structure

### Documentation (this feature)

```
specs/001-lucky-draw-homepage/
├── spec.md              # Feature specification
├── plan.md              # This file (/speckit.plan output)
├── research.md          # Phase 0 output (technology decisions)
├── data-model.md        # Phase 1 output (state structure)
├── quickstart.md        # Phase 1 output (developer guide)
├── contracts/           # Phase 1 output (component interfaces)
└── tasks.md             # Phase 2 output (/speckit.tasks - not yet created)
```

### Source Code (repository root)

```
src/
├── views/
│   ├── DisplayView.vue        # Display screen: shows slot machine animation
│   └── ControlView.vue        # Control screen: start/stop buttons for staff
├── components/
│   └── LuckyDrawMachine.vue   # Slot machine animation component (extracted for reuse)
├── composables/
│   ├── useFirebase.ts         # Firebase initialization and config
│   └── useLuckyDraw.ts        # Draw state management with Firebase sync
├── assets/
│   └── bg-static.jpg          # Background image (existing)
└── router/
    └── index.ts               # Router config (add /display and /control routes)

tests/
└── manual/
    ├── lucky-draw-test-plan.md      # Manual testing checklist
    └── dual-screen-sync-test.md     # Dual-screen synchronization test plan
```

**Structure Decision**: Single project structure (Option 1) with dual-screen routes. This is a frontend application with Firebase BaaS for synchronization. Two separate views (DisplayView and ControlView) accessed via routing (/display and /control routes). The Vue 3 composition API with VueUse Firebase utilities provides sufficient structure. State management via `useLuckyDraw` composable using VueUse's `useFirestore` for automatic Firebase synchronization. The LuckyDrawMachine component is extracted to keep display logic separate from control logic.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Firebase Backend-as-a-Service (violates Frontend-Only principle) | Dual-screen setup requires real-time state synchronization between display laptop and control computer at wedding venue | Pure frontend cannot sync state across separate physical devices. Custom WebSocket server would require hosting, deployment, monitoring, and maintenance - significantly more complex than managed Firebase BaaS. Local network solutions (peer-to-peer) are unreliable in event settings. |

---

## Phase 0: Research Complete ⚠️ (Updated for Firebase)

**Output**: [research.md](./research.md) - **Being updated for Firebase architecture**

**Key Decisions**:
1. CSS animations with Vue reactive data binding (no animation libraries)
2. Absolute positioning with CSS custom properties for drum coordinates
3. Crypto.getRandomValues() for fair random number generation
4. CSS cubic-bezier easing for natural deceleration (2.5s)
5. ~~Single reactive composable for state management~~ **→ Firebase Firestore + VueUse for state synchronization**
6. Guard clauses for edge case handling
7. **NEW: Firebase Firestore for real-time dual-screen synchronization**
8. **NEW: VueUse `useFirestore` composable for automatic Firebase binding**

**Result**: Two new dependencies added: `firebase` and `@vueuse/firebase`

---

## Phase 1: Design & Contracts Complete ⚠️ (Updated for Firebase)

**Outputs**: (Being updated for dual-screen Firebase architecture)
- [data-model.md](./data-model.md) - State structure, Firestore schema, transitions, validation
- [contracts/useLuckyDraw.ts](./contracts/useLuckyDraw.ts) - Composable interface with Firebase
- [contracts/useFirebase.ts](./contracts/useFirebase.ts) - Firebase initialization composable
- [contracts/DisplayView.vue.contract.md](./contracts/DisplayView.vue.contract.md) - Display screen contract
- [contracts/ControlView.vue.contract.md](./contracts/ControlView.vue.contract.md) - Control screen contract
- [quickstart.md](./quickstart.md) - Developer implementation guide with Firebase setup
- CLAUDE.md updated via agent context script

**Data Model Summary**:
- `LuckyDrawState` with 6 fields (status, currentDigits, targetNumber, targetDigits, timestamps)
- **Firestore document** at path `/lucky-draw/current-state` for real-time sync
- 4 states: idle → drawing → stopping → stopped
- State transitions validated with guard clauses
- Random number generation via Web Crypto API (1-320 range)
- VueUse `useFirestore` provides automatic two-way binding

**Component Architecture**:
- `DisplayView.vue` - Display screen with slot machine animation (read-only Firebase state)
- `ControlView.vue` - Control screen with start/stop buttons (writes to Firebase state)
- `LuckyDrawMachine.vue` - Extracted slot machine component (used by DisplayView)
- `useLuckyDraw()` composable - Firebase state management via VueUse
- `useFirebase()` composable - Firebase app initialization and config
- CSS-driven animations for performance (60fps target)

---

## Constitution Re-Check (Post-Design) ⚠️

**Principle I: Simplicity First** ✅
- Final design uses Vue composition patterns + VueUse library (proven pattern)
- Firebase and @vueuse/firebase added (minimal, necessary dependencies)
- Composables for Firebase init and state management
- Direct CSS animations, no animation libraries

**Principle II: Frontend-Only Architecture** ⚠️ **VIOLATION - JUSTIFIED**
- Uses Firebase BaaS for dual-screen real-time synchronization
- Justified: Physical separation of display and control screens requires network sync
- Alternative rejected: Custom server more complex than managed Firebase
- Mitigation: Firebase is BaaS (no custom backend code)

**Principle III: Visual Polish & User Experience** ✅
- CSS GPU-accelerated transforms for 60fps
- Cubic-bezier easing for natural deceleration
- Precise positioning via absolute layout
- will-change hints for optimization
- Firebase sync <100ms latency maintains smooth UX

**Principle IV: State-Driven Architecture** ✅
- Explicit state machine documented in data-model.md
- All transitions validated with guard functions
- State logged to console for debugging
- Firebase Firestore is source of truth for state sync

**Principle V: Event-Focused Reliability** ✅
- Edge cases documented including Firebase connection loss
- Manual testing checklist includes dual-screen sync testing
- Graceful degradation for network issues
- Firebase auto-reconnection for resilience

**Final Gate Result**: ⚠️ **CONDITIONAL PASS** - One justified violation (Principle II) documented in Complexity Tracking

---

## Implementation Readiness

**Status**: ✅ Ready for implementation (`/speckit.tasks`)

**Artifacts Complete**:
- [x] Technical research and decisions
- [x] Data model and state machine
- [x] Component contracts and interfaces
- [x] Developer quickstart guide
- [x] Agent context updated

**Next Command**: `/speckit.tasks` to generate task breakdown

