# Tasks: Lucky Draw Homepage

**Input**: Design documents from `/specs/001-lucky-draw-homepage/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Manual testing only (no automated tests requested in spec)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions
- Single project structure: `src/` at repository root
- Views: `src/views/`
- Components: `src/components/`
- Composables: `src/composables/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install Firebase dependencies and initialize project configuration

- [X] T001 Install Firebase and VueUse dependencies via `bun add firebase @vueuse/firebase`
- [X] T002 [P] Create Firebase configuration file in src/composables/useFirebase.ts
- [X] T003 [P] Add Firebase security rules to firestore.rules (optional, for later deployment)
- [X] T004 Update router configuration in src/router/index.ts to add /display and /control routes

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core Firebase and state management infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T005 Implement useFirebase composable in src/composables/useFirebase.ts with Firebase app initialization
- [X] T006 Implement useLuckyDraw composable in src/composables/useLuckyDraw.ts with Firestore sync using VueUse useFirestore
- [X] T007 Create initial Firestore document structure at /lucky-draw/current-state with idle state
- [X] T008 Add TypeScript interfaces for LuckyDrawState in src/composables/useLuckyDraw.ts

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Lucky Draw Interface (Priority: P1) 🎯 MVP Component

**Goal**: Display screen shows slot machine interface with background image and positioned number drums

**Independent Test**: Open /display route and verify background image fills screen height, drums are visible and positioned over slot machine visual in image

### Implementation for User Story 1

- [X] T009 [P] [US1] Create DisplayView.vue in src/views/DisplayView.vue with background container structure
- [X] T010 [P] [US1] Create LuckyDrawMachine.vue component in src/components/LuckyDrawMachine.vue for slot machine visual
- [X] T011 [US1] Import and use useLuckyDraw composable in DisplayView.vue (read-only mode)
- [X] T012 [US1] Implement background image layout in DisplayView.vue (height 100vh, width auto, centered)
- [X] T013 [US1] Implement drum container positioning in LuckyDrawMachine.vue (absolute positioning over background)
- [X] T014 [US1] Implement three drum elements in LuckyDrawMachine.vue with v-for over currentDigits
- [X] T015 [US1] Add CSS styling for drums in LuckyDrawMachine.vue (size, font, color, positioning)
- [X] T016 [US1] Fine-tune drum positioning coordinates in LuckyDrawMachine.vue to align with background slot machine visual
- [X] T017 [US1] Test responsive layout on different screen sizes and adjust centering

**Checkpoint**: Display view shows static interface with numbers at [0,0,0] from Firebase initial state

---

## Phase 4: User Story 4 - Control Draw from Separate Device (Priority: P1) 🎯 MVP Component

**Goal**: Control screen with start/stop buttons that update Firebase state, syncing to display screen in real-time

**Independent Test**: Open /display on one device and /control on another; clicking start/stop on control should update display within 100ms

### Implementation for User Story 4

- [X] T018 [P] [US4] Create ControlView.vue in src/views/ControlView.vue with control interface structure
- [X] T019 [US4] Import and use useLuckyDraw composable in ControlView.vue (read-write mode)
- [X] T020 [US4] Implement Start button in ControlView.vue that calls startDraw() method
- [X] T021 [US4] Implement Stop button in ControlView.vue that calls stopDraw() method
- [X] T022 [US4] Implement Reset button in ControlView.vue that calls reset() method
- [X] T023 [US4] Add button disabled states based on canStart and canStop computed values
- [X] T024 [US4] Implement startDraw() method in useLuckyDraw.ts to update Firebase status to 'drawing'
- [X] T025 [US4] Implement stopDraw() method in useLuckyDraw.ts to select random number and set status to 'stopping'
- [X] T026 [US4] Implement reset() method in useLuckyDraw.ts to return Firebase state to 'idle'
- [X] T027 [US4] Add state transition validation (guard clauses) in all action methods
- [X] T028 [US4] Add console logging for all state transitions in useLuckyDraw.ts
- [ ] T029 [US4] Test dual-screen sync: verify control actions update display within 100ms (MANUAL TESTING)

**Checkpoint**: Control screen can trigger state changes that sync to display screen via Firebase

---

## Phase 5: User Story 2 - Start Lucky Draw Animation (Priority: P2)

**Goal**: Display screen shows infinite spinning animation when Firebase status is 'drawing'

**Independent Test**: Click Start on control screen, verify display screen drums begin smooth spinning animation that continues indefinitely

### Implementation for User Story 2

- [X] T030 [P] [US2] Add CSS @keyframes spin animation in LuckyDrawMachine.vue for drum rotation
- [X] T031 [P] [US2] Implement drumClasses() method in DisplayView.vue to apply .drum--drawing class based on status
- [X] T032 [US2] Add CSS class .drum--drawing in LuckyDrawMachine.vue with animation: spin 0.1s linear infinite
- [X] T033 [US2] Add will-change: transform CSS property to drums for performance optimization
- [ ] T034 [US2] Test animation smoothness at 60fps using Chrome DevTools Performance tab (MANUAL TESTING)
- [ ] T035 [US2] Verify animation continues indefinitely until status changes from 'drawing' (MANUAL TESTING)

**Checkpoint**: Display shows smooth infinite spinning when control triggers start

---

## Phase 6: User Story 3 - Stop and Reveal Winner (Priority: P3)

**Goal**: Display screen decelerates smoothly to winning number when stop is triggered, then logs result to console

**Independent Test**: Click Stop on control screen while drawing, verify display decelerates over 2-3 seconds, stops on number 001-320, and console shows the number

### Implementation for User Story 3

- [X] T036 [P] [US3] Implement generateRandomNumber() function in useLuckyDraw.ts using crypto.getRandomValues() for range 1-320
- [X] T037 [P] [US3] Implement numberToDigits() helper function in useLuckyDraw.ts to convert number to [h,t,o] array
- [X] T038 [US3] Update stopDraw() method to call generateRandomNumber() and set targetNumber in Firebase
- [X] T039 [US3] Update stopDraw() method to calculate targetDigits from targetNumber
- [X] T040 [US3] Add setTimeout in stopDraw() to transition status from 'stopping' to 'stopped' after 2500ms
- [X] T041 [US3] Implement drumStyles() method in DisplayView.vue to set --target-digit CSS variable
- [X] T042 [US3] Add CSS class .drum--stopping in LuckyDrawMachine.vue with transition and transform to target digit
- [X] T043 [US3] Implement cubic-bezier(0.25, 0.1, 0.25, 1) easing for 2.5s deceleration transition
- [X] T044 [US3] Add console.log in useLuckyDraw.ts when status becomes 'stopped' showing targetNumber
- [ ] T045 [US3] Test deceleration timing and smoothness (should feel natural, not abrupt)
- [ ] T046 [US3] Test random number distribution over 50+ draws to verify fairness
- [ ] T047 [US3] Verify final number is clearly readable and stable after animation stops

**Checkpoint**: Complete draw cycle works: start → spin → stop → decelerate → reveal number → log to console

---

## Phase 7: Edge Cases & Robustness

**Purpose**: Handle edge cases and ensure reliability for live wedding event

- [X] T048 [P] Add guard clause in startDraw() to prevent starting if status is 'drawing' or 'stopping'
- [X] T049 [P] Add guard clause in stopDraw() to only allow stopping if status is 'drawing'
- [X] T050 Add handling for Firebase connection loss: display offline indicator in ControlView.vue
- [X] T051 Add handling for Firebase reconnection: auto-sync to current state in DisplayView.vue
- [ ] T052 Test rapid start/stop clicks: verify guard clauses prevent race conditions
- [ ] T053 Test stop immediately after start: verify animation begins deceleration correctly
- [ ] T054 Test window resize during animation: verify layout remains centered
- [ ] T055 Test page refresh during animation: verify state recovers from Firebase
- [X] T056 [P] Add @media (prefers-reduced-motion) support to reduce animation duration
- [X] T057 [P] Add error boundary for corrupted Firebase data: reset to idle if invalid state detected

**Checkpoint**: System handles edge cases gracefully and maintains reliability

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements for production readiness

- [ ] T058 [P] Fine-tune drum positioning for pixel-perfect alignment with background image
- [X] T059 [P] Optimize CSS for GPU acceleration (transform instead of position, will-change hints)
- [X] T060 Add visual feedback for control buttons (hover, active, disabled states)
- [X] T061 Add current state display in ControlView.vue (show idle/drawing/stopping/stopped)
- [X] T062 Add current number display in ControlView.vue (show targetNumber when stopped)
- [X] T063 Run bun lint and fix any linting issues
- [X] T064 Run bun type-check and fix any TypeScript errors
- [X] T065 Run bun format to format all code
- [X] T066 [P] Create manual testing checklist in specs/001-lucky-draw-homepage/tests/manual/lucky-draw-test-plan.md
- [X] T067 [P] Create dual-screen sync test plan in specs/001-lucky-draw-homepage/tests/manual/dual-screen-sync-test.md
- [ ] T068 Test on target display hardware (laptop screen or projector)
- [ ] T069 Test on target control device (tablet or second laptop)
- [ ] T070 Verify 60fps animation performance in production build (bun build && bun preview)
- [ ] T071 Verify Firebase sync latency is <100ms between devices
- [ ] T072 Document any final adjustments to drum positioning coordinates in quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - US1 and US4 can proceed in parallel (different components)
  - US2 depends on US1 (needs DisplayView.vue to exist)
  - US3 depends on US2 (needs animation structure in place)
- **Edge Cases (Phase 7)**: Depends on US1-US4 being complete
- **Polish (Phase 8)**: Depends on all user stories and edge cases

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - Display view foundation
- **User Story 4 (P1)**: Can start after Foundational (Phase 2) - Control view foundation
- **User Story 2 (P2)**: Depends on US1 complete - Adds animation to display
- **User Story 3 (P3)**: Depends on US2 complete - Adds deceleration and random selection

### Within Each User Story

- DisplayView and ControlView can be built in parallel (US1 + US4)
- Component structure before composable integration
- CSS before testing visual appearance
- Core implementation before edge case handling

### Parallel Opportunities

- **Phase 1**: T001, T002, T003, T004 can all run in parallel
- **Phase 2**: T005-T008 must run sequentially (dependencies on each other)
- **Phase 3 (US1)**: T009 and T010 can run in parallel (different files)
- **Phase 4 (US4)**: T018, T019 can start while US1 is in progress (different view file)
- **Phase 5 (US2)**: T030, T031, T032 can run in parallel (CSS additions)
- **Phase 6 (US3)**: T036, T037 can run in parallel (utility functions)
- **Phase 7**: T048, T049, T056, T057 can run in parallel (different guard clauses)
- **Phase 8**: T058, T059, T060, T066, T067 can run in parallel (independent polish tasks)

---

## Parallel Example: Foundational Phase

```bash
# These MUST run sequentially (dependencies):
1. T005: useFirebase.ts (Firebase initialization)
2. T006: useLuckyDraw.ts (depends on T005 - uses Firebase instance)
3. T007: Create Firestore document (depends on T006 - uses composable)
4. T008: Add TypeScript interfaces (can run parallel with T007)
```

## Parallel Example: User Story 1 + User Story 4

```bash
# These can run in parallel (different files, both depend only on Phase 2):
Developer A:
  - T009: Create DisplayView.vue
  - T010: Create LuckyDrawMachine.vue
  - T011-T017: Complete US1

Developer B (can start simultaneously):
  - T018: Create ControlView.vue
  - T019-T029: Complete US4
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 4 Only)

1. Complete Phase 1: Setup (install Firebase)
2. Complete Phase 2: Foundational (Firebase + state management) - CRITICAL
3. Complete Phase 3: User Story 1 (Display view)
4. Complete Phase 4: User Story 4 (Control view)
5. **STOP and VALIDATE**: Test dual-screen sync works, static display shows
6. This is a working MVP: two screens synced via Firebase, ready for animation

### Incremental Delivery

1. Setup + Foundational → Firebase infrastructure ready
2. Add US1 + US4 → Dual-screen sync working → Test independently → **MVP Demo!**
3. Add US2 → Animation working → Test independently → Demo with spinning
4. Add US3 → Full feature complete → Test independently → Demo complete cycle
5. Add Edge Cases → Reliability improved
6. Add Polish → Production ready for wedding

### Parallel Team Strategy

With two developers:

1. Team completes Setup (Phase 1) together
2. Team completes Foundational (Phase 2) together (sequential dependencies)
3. Once Foundational is done:
   - Developer A: User Story 1 (Display view) - T009 through T017
   - Developer B: User Story 4 (Control view) - T018 through T029
4. Team validates dual-screen MVP together
5. Developer A continues with US2 (Animation) - T030 through T035
6. Developer B can start Edge Cases or assist with US2
7. Team completes US3 together (depends on US2)
8. Team handles Edge Cases and Polish in parallel

---

## Notes

- **[P]** tasks = different files, no dependencies
- **[Story]** label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group of related tasks
- Stop at any checkpoint to validate story independently
- **Critical path**: Setup → Foundational → US1+US4 (MVP) → US2 → US3
- **Firebase required**: Internet connectivity needed for dual-screen sync
- **Manual testing**: Create test plans in Phase 8 before final hardware testing
- **Production build**: Test performance with `bun build && bun preview` before wedding
