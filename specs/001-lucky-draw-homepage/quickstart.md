# Developer Quickstart: Lucky Draw Homepage

**Feature**: 001-lucky-draw-homepage
**Branch**: `001-lucky-draw-homepage`
**Target**: Implement interactive slot machine animation on homepage

## Prerequisites

- Bun installed (package manager)
- Node.js 18+ (for tooling)
- Modern browser (Chrome/Safari/Firefox)
- Basic familiarity with Vue 3 Composition API

## Getting Started

### 1. Ensure you're on the feature branch

```bash
git branch  # Should show 001-lucky-draw-homepage
```

### 2. Install dependencies (if not already done)

```bash
bun install
```

### 3. Review the design documents

Read in order:
1. [spec.md](./spec.md) - Feature requirements and acceptance criteria
2. [research.md](./research.md) - Technical decisions and rationale
3. [data-model.md](./data-model.md) - State structure and transitions
4. [contracts/](./contracts/) - Component and composable interfaces

### 4. Understanding the architecture

**Key Principle**: Simplicity First
- No utility functions or helper libraries
- Direct implementations in components
- State managed via single composable
- CSS animations, not JavaScript animation loops

**Components**:
```
src/views/HomeView.vue          ← Main page (implements most logic)
src/composables/useLuckyDraw.ts ← State management composable
```

**Flow**:
1. User triggers start → status becomes 'drawing'
2. Numbers spin infinitely (CSS animation)
3. User triggers stop → random number selected, status becomes 'stopping'
4. Drums decelerate to show winning number (CSS transition)
5. Status becomes 'stopped', number logged to console

## Implementation Checklist

### Phase 1: Create the composable

**File**: `src/composables/useLuckyDraw.ts`

Reference: [contracts/useLuckyDraw.ts](./contracts/useLuckyDraw.ts)

```bash
# Create composables directory if it doesn't exist
mkdir -p src/composables
```

Key implementation points:
- [ ] Define `LuckyDrawState` interface matching data-model.md
- [ ] Create reactive state with `ref<LuckyDrawState>`
- [ ] Implement `generateRandomNumber()` using `crypto.getRandomValues()`
- [ ] Implement `numberToDigits()` helper (1 → [0,0,1])
- [ ] Implement `startDraw()` with state validation
- [ ] Implement `stopDraw()` with random selection + setTimeout for transition
- [ ] Implement `reset()` to return to idle
- [ ] Export computed refs for `status`, `currentDigits`, `targetNumber`
- [ ] Add console logging for all state transitions

**Testing**:
```typescript
// In browser console or test file
const { startDraw, stopDraw, state } = useLuckyDraw()
startDraw()
console.log(state.value.status) // 'drawing'
stopDraw()
// Wait 2.5 seconds
console.log(state.value.status) // 'stopped'
console.log(state.value.targetNumber) // 1-320
```

### Phase 2: Update HomeView component

**File**: `src/views/HomeView.vue`

Reference: [contracts/HomeView.vue.contract.md](./contracts/HomeView.vue.contract.md)

**Template**:
- [ ] Background container with `height: 100vh`
- [ ] Background image with `height: 100%` and `width: auto`
- [ ] Drum container absolutely positioned (adjust coordinates to match image)
- [ ] Three drum divs with `v-for` over `currentDigits`
- [ ] Optional control buttons (shown only in dev mode)

**Script**:
- [ ] Import and call `useLuckyDraw()`
- [ ] Destructure needed refs and methods
- [ ] Implement `drumClasses()` to apply CSS classes based on status
- [ ] Implement `drumStyles()` to set `--target-digit` CSS variable

**Styles**:
- [ ] Background container centering and full viewport height
- [ ] Drum positioning (start with `top: 48%, left: 50%` and adjust)
- [ ] Drum styling (size, font, color based on design)
- [ ] `@keyframes spin` for infinite rotation
- [ ] `.drum--drawing` class with spin animation
- [ ] `.drum--stopping` class with transition to target digit
- [ ] Control buttons styling (dev only)

### Phase 3: Adjust positioning

**Critical**: Drum positions must align with slot machine visual in background image.

1. Run dev server:
   ```bash
   bun dev
   ```

2. Open browser to `http://localhost:5173`

3. Adjust CSS variables in HomeView.vue:
   ```css
   .drum-container {
     top: 48%;    /* Adjust up/down */
     left: 50%;   /* Adjust left/right */
     gap: 2rem;   /* Spacing between drums */
   }

   .drum {
     width: 4rem;   /* Drum width */
     height: 6rem;  /* Drum height */
     font-size: 4rem; /* Number size */
   }
   ```

4. Use browser DevTools to inspect and tweak until aligned

### Phase 4: Test the animation

**Manual Testing Checklist**:

Start state:
- [ ] Page loads with idle state
- [ ] Background image fills full height
- [ ] Drums show [0, 0, 0]

Drawing state:
- [ ] Click Start → status changes to 'drawing'
- [ ] Numbers spin smoothly (check for 60fps in DevTools Performance)
- [ ] Animation continues indefinitely
- [ ] Start button becomes disabled

Stopping state:
- [ ] Click Stop → random number is selected
- [ ] Numbers begin decelerating smoothly
- [ ] Deceleration takes approximately 2.5 seconds
- [ ] Stop button becomes disabled during deceleration

Stopped state:
- [ ] Animation stops completely
- [ ] Final number is clearly readable
- [ ] Console shows: `Draw complete: <number>`
- [ ] Number is between 001 and 320
- [ ] Reset button works to return to idle

Edge cases:
- [ ] Rapid Start/Stop clicks don't cause errors
- [ ] Stop immediately after Start works correctly
- [ ] Window resize maintains layout
- [ ] Refreshing page during animation doesn't crash

### Phase 5: Performance verification

```bash
# Run production build
bun build

# Preview production build
bun preview
```

**Check**:
- [ ] Animation is smooth (use Chrome DevTools Performance tab)
- [ ] Frame rate stays at 60fps during spin
- [ ] No layout shifts or jank during deceleration
- [ ] Bundle size is reasonable (check network tab)

## Development Commands

```bash
# Start dev server (auto-reload on changes)
bun dev

# Type checking
bun type-check

# Lint code
bun lint

# Format code
bun format

# Build for production
bun build

# Preview production build
bun preview
```

## Troubleshooting

### Animation not smooth

**Problem**: Choppy spinning or deceleration
**Solution**:
- Check for JavaScript errors in console
- Verify `will-change: transform` is set on drums
- Use transform-based rotation, not position changes
- Check if other processes are using CPU

### Numbers not aligning with slot machine

**Problem**: Drums appear in wrong position
**Solution**:
- Inspect background image to find actual slot machine coordinates
- Adjust `.drum-container` top/left percentages
- Use browser DevTools to overlay guides
- Consider different screen aspect ratios

### Random numbers seem biased

**Problem**: Some numbers appear more often
**Solution**:
- Verify using `crypto.getRandomValues()` not `Math.random()`
- Check rejection sampling implementation in `generateRandomNumber()`
- Test with 100+ draws and analyze distribution

### State transitions not working

**Problem**: Buttons don't trigger state changes
**Solution**:
- Check console for warning messages from guard clauses
- Verify `canStart` and `canStop` computed values
- Ensure reactive state is properly initialized
- Check for conflicting event listeners

## File Structure

```
src/
├── views/
│   └── HomeView.vue              # ← Create/modify this
├── composables/
│   └── useLuckyDraw.ts           # ← Create this
├── assets/
│   └── bg-static.jpg             # ← Already exists
└── router/
    └── index.ts                  # ← Verify route exists for '/'

specs/001-lucky-draw-homepage/
├── spec.md                       # ← Feature requirements
├── plan.md                       # ← Implementation plan
├── research.md                   # ← Technical decisions
├── data-model.md                 # ← State structure
├── quickstart.md                 # ← This file
└── contracts/                    # ← Component interfaces
    ├── useLuckyDraw.ts
    └── HomeView.vue.contract.md
```

## Next Steps After Implementation

1. **Code quality**:
   ```bash
   bun lint
   bun type-check
   bun format
   ```

2. **Manual testing**: Test all scenarios in checklist above

3. **Target hardware testing**: Test on actual display device for wedding

4. **Edge case validation**: Test rapid clicks, window resize, refresh during animation

5. **Performance verification**: Check 60fps in production build

6. **Documentation**: Update if any implementation deviates from contracts

## Key Principles Reminder

From [constitution.md](../../.specify/memory/constitution.md):

1. **Simplicity First**: Keep it direct, no unnecessary abstractions
2. **Frontend-Only**: No backend, no API calls, all client-side
3. **Visual Polish**: 60fps animations, exact visual match to design
4. **State-Driven**: Explicit state machine, predictable transitions
5. **Event-Focused Reliability**: Must work perfectly at the wedding

## Questions or Issues?

Review the design documents in this directory:
- Specification unclear? → Read [spec.md](./spec.md)
- Technical decision rationale? → Read [research.md](./research.md)
- State structure questions? → Read [data-model.md](./data-model.md)
- Component API unclear? → Read [contracts/](./contracts/)

---

**Ready to implement?** Start with Phase 1 (composable) and work through the checklist sequentially.
