# Feature Specification: Lucky Draw Homepage

**Feature Branch**: `001-lucky-draw-homepage`
**Created**: 2025-10-20
**Status**: Draft
**Input**: User description: "implement the home page, page này có kích thước dựa h oàng toàn vào ảnh @src/assets/bg-static.jpg, chiều cao của ảnh fill screen, chiều rộng là auto, trong này sẽ có các con số nằm trùng với vị trí của khung máy quay số. khi có trang thái drawing thì nó sẽ có hiệu ứng quay số, khi có event stop thì nó sẽ chậm rãi stop, và khi đã cuwngf hawngr, nó sẽ console log ra con số giá trị."

## Clarifications

### Session 2025-10-20

- Q: How should the drum position configuration work (single 3-digit number or multiple independent prizes)? → A: Single 3-digit number ranging from 001 to 320
- Q: What animation timing should be used for the lucky draw spinning effect? → A: Spin indefinitely until stop event; on stop, select random number then slowly animate to that number
- Q: How are the display and controls structured? → A: Dual-screen setup - display screen on laptop shows animation, control screen on separate computer triggers start/stop events via Firebase real-time sync

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Lucky Draw Interface (Priority: P1)

Guests visiting the wedding website can see an interactive lucky draw interface with a decorative background and a slot machine visual centered on the page.

**Why this priority**: This is the foundation of the feature - without the interface, no other functionality can exist. It delivers immediate value by presenting the wedding's lucky draw game visually.

**Independent Test**: Can be fully tested by opening the homepage and verifying that the background image fills the screen height with appropriate auto-width scaling and that all visual elements are properly positioned.

**Acceptance Scenarios**:

1. **Given** a guest visits the homepage, **When** the page loads, **Then** the background image fills the entire screen height while maintaining aspect ratio with auto-width
2. **Given** the page is displayed, **When** the guest views the slot machine area, **Then** numbers are visible and positioned correctly over the slot machine drum visual
3. **Given** different screen sizes, **When** the page is resized, **Then** the layout remains centered and proportional

---

### User Story 2 - Start Lucky Draw Animation (Priority: P2)

Guests can trigger the lucky draw to begin spinning, creating an engaging slot machine animation effect that builds anticipation.

**Why this priority**: This provides the core interactive experience. Once the interface exists (P1), this adds the engaging animation that makes the feature fun and usable.

**Independent Test**: Can be fully tested by triggering the draw state and observing smooth number rotation animation on the slot machine drums.

**Acceptance Scenarios**:

1. **Given** the homepage is displayed, **When** the drawing state is activated, **Then** numbers on the slot machine drums begin animating with a smooth spinning effect
2. **Given** the animation is running, **When** the guest observes the effect, **Then** the spinning creates a realistic slot machine visual experience
3. **Given** the draw has started, **When** time passes, **Then** the animation continues indefinitely without stopping until the stop event is triggered

---

### User Story 3 - Stop and Reveal Winner (Priority: P3)

Guests can stop the lucky draw, which gradually slows down the spinning animation before revealing the final winning number, creating a dramatic reveal moment.

**Why this priority**: This completes the user experience by providing closure and revealing the result. It depends on both the interface (P1) and animation (P2) being functional.

**Independent Test**: Can be fully tested by triggering the stop event and verifying that the animation decelerates smoothly before stopping on a final number that is logged to the console.

**Acceptance Scenarios**:

1. **Given** the slot machine is spinning indefinitely, **When** the stop event is triggered, **Then** a random number (001-320) is selected and the animation begins decelerating toward that number
2. **Given** the deceleration has started, **When** the drums slow down, **Then** the three digits gradually align to display the selected winning number
3. **Given** the animation has stopped, **When** the final state is reached, **Then** the winning number value is logged to the browser console
4. **Given** the draw is complete, **When** the guest views the result, **Then** the final number remains stable and readable

---

### User Story 4 - Control Draw from Separate Device (Priority: P1)

Wedding staff can control the lucky draw (start/stop) from a separate control screen/computer, with changes instantly reflected on the display screen via real-time synchronization.

**Why this priority**: This is essential infrastructure for the dual-screen setup. The display and control screens must stay synchronized in real-time for the feature to work at the wedding venue.

**Independent Test**: Can be fully tested by opening the display screen on one device and the control screen on another device, then verifying that start/stop actions on the control screen immediately update the display screen state.

**Acceptance Scenarios**:

1. **Given** both display and control screens are loaded, **When** the control screen triggers start, **Then** the display screen begins spinning within 100ms
2. **Given** the display is spinning, **When** the control screen triggers stop, **Then** the display screen begins deceleration within 100ms
3. **Given** one screen loses connection, **When** connection is restored, **Then** the screen syncs to the current state automatically
4. **Given** the control screen is not yet loaded, **When** the display screen loads, **Then** it shows the current state from Firebase (idle/drawing/stopping/stopped)

---

### Edge Cases

- What happens when the stop event is triggered immediately after the animation starts (before completing one full cycle)?
- How does the system handle rapid repeated start/stop events?
- What happens if the stop event is triggered while already in deceleration state?
- What happens if a new start event is triggered while the animation is still decelerating from a previous stop?
- What happens if the background image fails to load?
- How does the layout adapt to extremely narrow or wide screens?
- What happens when the page is loaded on devices with very small screens (mobile)?
- How long can the animation spin continuously without performance degradation?
- What happens when Firebase connection is lost during drawing?
- What happens when the display screen reconnects after being offline?
- What happens if both control and display screens try to trigger events simultaneously?
- What happens when Firebase state is corrupted or contains invalid data?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Page layout MUST be sized based on the background image (bg-static.jpg), with height filling the screen and width scaling automatically to maintain aspect ratio
- **FR-002**: System MUST display numerical values positioned to align with the slot machine drum frames shown in the background image
- **FR-003**: System MUST support a "drawing" state that triggers continuous number rotation animation on the slot machine drums, spinning indefinitely until stopped
- **FR-004**: System MUST support a "stop" event that selects a random winning number (001-320) and initiates gradual deceleration of the spinning animation toward that number
- **FR-005**: System MUST bring the animation to a complete stop after the deceleration period, with all three drums displaying the selected winning number
- **FR-006**: System MUST log the final winning number value to the browser console when the animation stops
- **FR-007**: System MUST display a single 3-digit number (with leading zeros) ranging from 001 to 320 across the three drum positions
- **FR-008**: System MUST randomly select the winning number only after the stop event is triggered (not predetermined)
- **FR-009**: System MUST animate each of the three drums independently during deceleration to align with the corresponding digit of the winning number
- **FR-010**: System MUST synchronize draw state in real-time between display screen and control screen via Firebase Firestore
- **FR-011**: Display screen MUST react to state changes from Firebase within 100ms to maintain synchronization
- **FR-012**: Control screen MUST provide interface to trigger start/stop events that update Firebase state
- **FR-013**: System MUST handle Firebase connection loss gracefully and reconnect automatically when network is restored
- **FR-014**: System MUST initialize from Firebase state on page load to show current draw status

### Key Entities

- **Draw State**: Represents the current state of the lucky draw (idle, drawing, stopping, stopped) and controls animation behavior
- **Number Display**: The 3-digit numerical value (001-320) shown across the slot machine drum positions, including both animated and final states
- **Animation Control**: Manages the spin speed, deceleration curve, and final positioning of numbers

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Background image fills 100% of viewport height while maintaining aspect ratio across all standard screen sizes
- **SC-002**: Drawing animation completes smooth transitions without visible frame drops or stuttering
- **SC-003**: Deceleration from spinning to stopped state takes 2-4 seconds after stop event is triggered and feels natural to users
- **SC-004**: Final number is clearly readable and remains stable after animation stops
- **SC-005**: Console logging occurs immediately (within 100ms) after animation stops
- **SC-006**: Page loads and displays correctly on both desktop and mobile devices
- **SC-007**: Users can successfully complete a full draw cycle (start → spin → stop → result) without errors
- **SC-008**: Random number selection occurs immediately (within 50ms) when stop event is triggered, before deceleration begins

## Assumptions

- The background image (bg-static.jpg) contains a slot machine visual with clearly defined drum positions
- The slot machine has 3 drum positions based on the visual design in the provided image
- Animation will be controlled programmatically (state-based) with start/stop triggers
- Standard web animation frame rates (60fps) are sufficient for smooth visual effects
- Console logging is sufficient for MVP; no visual display of the number is required initially
- The feature is for entertainment/engagement at a wedding event, not for legal gambling purposes
- Numbers are displayed as a single 3-digit value from 001 to 320 (320 total possible outcomes)
- Spinning animation runs continuously (indefinitely) until stop event is triggered
- Random number selection happens at stop event trigger time, then drums decelerate to show that number
- Deceleration period is approximately 2-4 seconds for a natural stopping effect
- Each drum decelerates independently to align with its corresponding digit
