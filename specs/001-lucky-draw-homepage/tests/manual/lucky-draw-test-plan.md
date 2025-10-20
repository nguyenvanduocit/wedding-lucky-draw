# Lucky Draw Manual Testing Plan

**Feature**: Lucky Draw Homepage - Wedding Event Lucky Draw System
**Version**: 1.0
**Date**: 2025-10-20
**Tester**: _____________

---

## Pre-Test Setup

### Requirements
- [ ] Two devices available (laptop/desktop for display, tablet/phone/laptop for control)
- [ ] Both devices connected to the internet (Firebase requires connectivity)
- [ ] Display device connected to projector or large screen (if available)
- [ ] Background image (bg-static.jpg) properly positioned
- [ ] Build application: `bun build && bun preview`

### URLs
- Display Screen: `http://localhost:4173/display` (or production URL)
- Control Screen: `http://localhost:4173/control` (or production URL)

---

## Test Suite 1: Basic Functionality

### Test 1.1: Initial State Display
**User Story**: US1 - View Lucky Draw Interface
**Priority**: P1 (Critical)

**Steps**:
1. Open `/display` on display device
2. Observe initial state

**Expected Results**:
- [ ] Background image fills screen height (100vh)
- [ ] Background image is centered horizontally
- [ ] Three drums are visible over the background
- [ ] Drums display [0, 0, 0] initially
- [ ] No animation or spinning

**Notes**: _______________

---

### Test 1.2: Control Panel Initial State
**User Story**: US4 - Control Draw from Separate Device
**Priority**: P1 (Critical)

**Steps**:
1. Open `/control` on control device
2. Observe control panel interface

**Expected Results**:
- [ ] Current Status shows "IDLE"
- [ ] Start Draw button is enabled (green)
- [ ] Stop Draw button is disabled (gray)
- [ ] Reset button is enabled
- [ ] No winning number displayed
- [ ] URLs displayed correctly

**Notes**: _______________

---

## Test Suite 2: Draw Cycle

### Test 2.1: Start Draw Animation
**User Story**: US2 - Start Lucky Draw Animation
**Priority**: P2

**Steps**:
1. Ensure display screen shows idle state
2. Click "Start Draw" on control screen
3. Observe both screens

**Expected Results (Control Screen)**:
- [ ] Status changes to "DRAWING"
- [ ] Status text pulses (animation)
- [ ] Start Draw button becomes disabled
- [ ] Stop Draw button becomes enabled

**Expected Results (Display Screen)**:
- [ ] Drums begin spinning animation
- [ ] Animation is smooth (60fps)
- [ ] Animation continues indefinitely
- [ ] No console errors

**Performance Check**:
- [ ] Open Chrome DevTools (F12) → Performance tab
- [ ] Record for 5 seconds
- [ ] Verify consistent 60fps in recording

**Notes**: _______________

---

### Test 2.2: Stop Draw and Reveal Winner
**User Story**: US3 - Stop and Reveal Winner
**Priority**: P3

**Steps**:
1. Start a draw (Test 2.1)
2. Wait 2-3 seconds
3. Click "Stop Draw" on control screen
4. Observe both screens
5. Check browser console

**Expected Results (Control Screen)**:
- [ ] Status changes to "STOPPING" immediately
- [ ] Status then changes to "STOPPED" after 2.5s
- [ ] Winning number displays (format: 001-320)
- [ ] Stop Draw button becomes disabled
- [ ] Start Draw button remains disabled during deceleration
- [ ] Start Draw button becomes enabled after stopped

**Expected Results (Display Screen)**:
- [ ] Drums stop spinning immediately
- [ ] Drums decelerate smoothly over 2-3 seconds
- [ ] Deceleration feels natural (not abrupt)
- [ ] Final number is clearly readable
- [ ] Final number is stable (no jitter)

**Expected Results (Browser Console)**:
- [ ] Console log: "Draw stopping, target: [number]"
- [ ] Console log: "Draw complete: [number]"
- [ ] No errors or warnings

**Notes**: _______________

---

### Test 2.3: Reset After Draw
**User Story**: US4 - Control Draw from Separate Device
**Priority**: P1

**Steps**:
1. Complete a full draw cycle (Test 2.2)
2. Click "Reset" on control screen
3. Observe both screens

**Expected Results (Control Screen)**:
- [ ] Status changes to "IDLE"
- [ ] Winning number disappears
- [ ] Start Draw button enabled
- [ ] Stop Draw button disabled

**Expected Results (Display Screen)**:
- [ ] Drums return to [0, 0, 0]
- [ ] No animation
- [ ] Ready for next draw

**Notes**: _______________

---

## Test Suite 3: Dual-Screen Synchronization

### Test 3.1: Real-Time Sync - Start Action
**User Story**: US4 - Control Draw from Separate Device
**Priority**: P1 (Critical)

**Steps**:
1. Position both screens side-by-side
2. Click "Start Draw" on control screen
3. Measure sync latency (visually or with stopwatch)

**Expected Results**:
- [ ] Display screen starts animation within 100ms
- [ ] Both screens reflect status change simultaneously
- [ ] No visible delay between control action and display response

**Notes**: _______________

---

### Test 3.2: Real-Time Sync - Stop Action
**User Story**: US4 - Control Draw from Separate Device
**Priority**: P1 (Critical)

**Steps**:
1. Start a draw
2. Click "Stop Draw" on control screen
3. Observe sync timing

**Expected Results**:
- [ ] Display screen begins deceleration within 100ms
- [ ] Both screens show "STOPPING" status simultaneously
- [ ] Winning number appears on control screen immediately

**Notes**: _______________

---

## Test Suite 4: Edge Cases

### Test 4.1: Rapid Button Clicks
**Priority**: P2

**Steps**:
1. Click "Start Draw" multiple times rapidly (5 clicks in 1 second)
2. Observe behavior
3. Click "Stop Draw" multiple times rapidly
4. Observe behavior

**Expected Results**:
- [ ] No duplicate draws started
- [ ] Guard clauses prevent invalid state transitions
- [ ] Console shows warnings (if applicable)
- [ ] No crashes or errors
- [ ] Animation state remains consistent

**Notes**: _______________

---

### Test 4.2: Stop Immediately After Start
**Priority**: P2

**Steps**:
1. Click "Start Draw"
2. Immediately click "Stop Draw" (within 0.5 seconds)
3. Observe animation behavior

**Expected Results**:
- [ ] Deceleration begins correctly
- [ ] No animation glitches
- [ ] Final number is valid (001-320)
- [ ] System reaches "STOPPED" state properly

**Notes**: _______________

---

### Test 4.3: Network Disconnection
**Priority**: P2

**Steps**:
1. Start the application with both screens connected
2. Disconnect WiFi/Internet on one device
3. Try to perform actions
4. Reconnect WiFi/Internet

**Expected Results (Control Screen)**:
- [ ] Offline indicator appears when disconnected
- [ ] Offline indicator shows "Offline - Changes will sync when reconnected"
- [ ] Offline indicator disappears when reconnected

**Expected Results (Display Screen)**:
- [ ] Offline indicator appears in top-right corner
- [ ] Shows "Offline" with blinking dot
- [ ] Indicator disappears when reconnected
- [ ] State syncs automatically after reconnection

**Notes**: _______________

---

### Test 4.4: Page Refresh During Animation
**Priority**: P2

**Steps**:
1. Start a draw (spinning animation)
2. Refresh the display screen (F5 or Cmd+R)
3. Observe recovery behavior

**Expected Results**:
- [ ] Page reloads successfully
- [ ] Firebase state is restored
- [ ] Animation resumes from current state
- [ ] No state corruption or errors

**Notes**: _______________

---

### Test 4.5: Window Resize During Animation
**Priority**: P3

**Steps**:
1. Start a draw (spinning animation)
2. Resize the browser window (make smaller, larger, fullscreen)
3. Observe layout behavior

**Expected Results**:
- [ ] Background image remains centered
- [ ] Drums remain positioned correctly
- [ ] Animation continues smoothly
- [ ] No layout breaks or overlaps

**Notes**: _______________

---

## Test Suite 5: Random Number Distribution

### Test 5.1: Multiple Draws - Fairness Check
**Priority**: P2

**Steps**:
1. Perform 50 consecutive draws
2. Record all winning numbers
3. Analyze distribution

**Expected Results**:
- [ ] All numbers are within range 001-320
- [ ] No obvious patterns (e.g., always even, always divisible by 10)
- [ ] Numbers appear reasonably distributed
- [ ] No duplicate patterns in consecutive draws

**Record Results** (first 10 draws):
1. _____ 2. _____ 3. _____ 4. _____ 5. _____
6. _____ 7. _____ 8. _____ 9. _____ 10. _____

**Notes**: _______________

---

## Test Suite 6: Visual Polish & Accessibility

### Test 6.1: Animation Smoothness
**Priority**: P2

**Steps**:
1. Start multiple draws
2. Observe animation quality
3. Test on different browsers (Chrome, Firefox, Safari)

**Expected Results**:
- [ ] Spinning is smooth and consistent
- [ ] Deceleration easing feels natural
- [ ] No jittery or stuttering motion
- [ ] Works consistently across browsers

**Notes**: _______________

---

### Test 6.2: Reduced Motion Support
**Priority**: P3

**Steps**:
1. Enable reduced motion in OS settings:
   - **macOS**: System Preferences → Accessibility → Display → Reduce motion
   - **Windows**: Settings → Ease of Access → Display → Show animations
2. Refresh the application
3. Perform a draw cycle

**Expected Results**:
- [ ] Animation duration is reduced (0.5s instead of 2.5s)
- [ ] Drawing animation is disabled or reduced
- [ ] Functionality still works correctly
- [ ] Numbers are still clearly visible

**Notes**: _______________

---

### Test 6.3: Drum Positioning Alignment
**Priority**: P2

**Steps**:
1. Display on full screen (or projector)
2. Observe drum positioning relative to background image
3. Check alignment at different screen sizes

**Expected Results**:
- [ ] Drums align with slot machine visual in background
- [ ] Position is pixel-perfect (or close enough)
- [ ] Positioning works on common screen sizes (1920x1080, 1366x768)

**Adjustment needed?**: _______________
**Recommended coordinates**: _______________

**Notes**: _______________

---

## Test Suite 7: Production Readiness

### Test 7.1: Production Build Performance
**Priority**: P1

**Steps**:
1. Build for production: `bun build`
2. Preview production build: `bun preview`
3. Test on production URLs
4. Measure performance

**Expected Results**:
- [ ] Build completes without errors
- [ ] No console errors in production
- [ ] Firebase sync latency < 100ms
- [ ] Animation runs at 60fps
- [ ] Page loads quickly (< 2 seconds)

**Notes**: _______________

---

### Test 7.2: Hardware Testing
**Priority**: P1 (Critical)

**Steps**:
1. Connect display device to actual projector/TV for wedding
2. Use actual control device (tablet/phone)
3. Test in actual venue lighting conditions
4. Perform full draw cycle

**Expected Results**:
- [ ] Display is clearly visible from audience distance
- [ ] Numbers are large enough to read
- [ ] Colors and contrast are adequate
- [ ] Control device is responsive
- [ ] WiFi connectivity is stable in venue

**Hardware Used**:
- Display: _______________
- Control: _______________
- Venue: _______________

**Notes**: _______________

---

## Test Results Summary

**Total Tests**: 20
**Tests Passed**: _____
**Tests Failed**: _____
**Tests Skipped**: _____

**Critical Issues Found**: _____

**Recommended Actions Before Wedding**:
1. _______________
2. _______________
3. _______________

**Tester Signature**: _____________
**Date Completed**: _____________

---

## Notes & Observations

_Use this space for additional observations, issues, or suggestions:_

_______________
_______________
_______________
