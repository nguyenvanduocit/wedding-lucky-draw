<!--
SYNC IMPACT REPORT
Version: 0.0.0 → 1.0.0
Bump Type: MAJOR (Initial constitution creation)
Modified Principles: N/A (new constitution)
Added Sections: All sections (initial creation)
Removed Sections: None

Templates Status:
✅ plan-template.md - Reviewed, aligned with Visual Polish principle
✅ spec-template.md - Reviewed, aligned with User-First principle
✅ tasks-template.md - Reviewed, compatible with all principles
✅ agent-file-template.md - Reviewed, no changes needed
✅ checklist-template.md - Reviewed, no changes needed

Follow-up TODOs: None
-->

# Wedding Lucky Draw Constitution

## Core Principles

### I. Simplicity First (NON-NEGOTIABLE)

Keep implementations direct and straightforward. Avoid introducing utility functions, helper abstractions, or architectural patterns unless absolutely necessary. Every abstraction must justify its existence by solving a concrete, current problem—not a hypothetical future one.

**Rationale**: This is a small, purpose-built application for a single event. Over-engineering reduces maintainability and increases complexity without corresponding benefits. Code should be easy to read, modify, and debug by someone unfamiliar with the codebase.

**Rules**:
- No utility/helper function libraries
- No design pattern implementations unless required by framework
- Direct implementations preferred over abstractions
- Delete unused code immediately
- Question every new dependency

### II. Frontend-Only Architecture

This application operates entirely in the browser with no backend services. All state management, business logic, and data persistence happens client-side using browser APIs.

**Rationale**: A backend is unnecessary overhead for this use case. The application needs to work reliably at a wedding venue without depending on server infrastructure, network reliability, or API availability.

**Rules**:
- All state management must be client-side (Vue composables, reactive state)
- Use browser localStorage/sessionStorage for persistence if needed
- No API calls or server communication
- All assets bundled with application
- Application must work offline after initial load

### III. Visual Polish & User Experience

The display screen is the centerpiece of the wedding celebration. Visual quality, smooth animations, and reliable behavior are paramount. The interface must be visually impressive and work flawlessly under pressure.

**Rationale**: This application will be used during a live wedding event with guests watching. Technical failures or poor visual quality would detract from the celebration. User experience takes priority over code elegance.

**Rules**:
- Animations must be smooth (60fps target)
- Display screen must match design specifications exactly
- Responsive scaling based on background image dimensions
- Test on target display hardware before event
- Visual bugs are P0 severity

### IV. State-Driven Architecture

Application behavior is controlled by explicit state machines. The display and controller screens synchronize through shared reactive state. State transitions must be predictable and debuggable.

**Rationale**: The application has clear states (idle, drawing, stopped) and well-defined transitions. Explicit state management prevents race conditions and makes behavior predictable during the live event.

**Rules**:
- Use Vue 3 reactive state for application state
- State transitions must be explicit and logged
- Display and controller must stay synchronized
- State persistence for recovery from accidental refresh
- State must be inspectable via Vue DevTools

### V. Event-Focused Reliability

This application will be used exactly once at a wedding. It must work perfectly on that day. Reliability trumps feature richness.

**Rationale**: There are no second chances during a live event. A failure would be permanently memorable for the wrong reasons. The application must be thoroughly tested and bulletproof.

**Rules**:
- Manual testing on target hardware is mandatory
- Offline functionality after initial load
- Graceful handling of edge cases (double-clicks, rapid state changes)
- Clear visual feedback for all interactions
- Ability to reset/restart without page refresh

## Technology Standards

### Stack Constraints

**Language**: TypeScript (strict mode)
**Framework**: Vue 3 Composition API
**Build Tool**: Vite (with rolldown-vite)
**Package Manager**: Bun (never npm)
**Styling**: CSS (no CSS frameworks unless explicitly required)

**Rationale**: These are the existing project technologies. Maintain consistency and leverage the configured tooling.

### Code Quality

**Linting**: Triple-layer with ESLint + Prettier + Oxlint
**Type Checking**: vue-tsc for .vue files
**Formatting**:
- No semicolons
- Single quotes
- 2-space indentation
- 100 character line length
- LF line endings

**Commands**:
- `bun lint` - Run all linters
- `bun format` - Format code
- `bun type-check` - Type validation
- `bun build` - Production build

## Development Workflow

### File Organization

```
src/
├── views/         # Route-level components (Display, Controller)
├── components/    # Reusable UI components
├── composables/   # Shared reactive logic
├── assets/        # Images, fonts, static resources
└── router/        # Route configuration
```

### Component Patterns

- **Views**: Page-level components in `/src/views/`
- **Components**: Reusable UI elements in `/src/components/`
- **Composables**: Shared reactive logic (e.g., `useLuckyDraw`, `useDrawingAnimation`)
- **Props/Events**: Standard Vue patterns for component communication
- **State**: Centralized in composables, accessed via composition API

### Development Process

1. Implement feature directly in component
2. Extract to composable only if shared across multiple components
3. Run `bun lint` before committing
4. Test manually on development server
5. Test on target hardware before event

## Governance

### Amendment Process

Constitution changes require:
1. Clear justification for the change
2. Impact assessment on existing code
3. Update to this version number following semantic versioning
4. Alignment check with all template files

### Versioning Policy

- **MAJOR**: Principle removal, redefinition, or architectural change
- **MINOR**: New principle added or expanded guidance
- **PATCH**: Clarifications, wording improvements, typo fixes

### Compliance

- All feature specifications must align with Core Principles
- Implementation plans must reference relevant principles
- Code reviews must verify adherence to constitution
- Violations require explicit justification in Complexity Tracking section

### Simplicity Enforcement

Any complexity must be justified in implementation plans:
- Why is this abstraction necessary?
- What simpler alternative was rejected?
- What concrete problem does this solve?

If these questions cannot be answered clearly, the complexity is not justified.

**Version**: 1.0.0 | **Ratified**: 2025-10-20 | **Last Amended**: 2025-10-20
