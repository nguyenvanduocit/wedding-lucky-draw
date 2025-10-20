# Dual-Screen Sync Test Plan

**Feature**: Firebase Real-Time Synchronization for Lucky Draw
**Version**: 1.0
**Date**: 2025-10-20
**Tester**: _____________

---

## Purpose

This test plan focuses specifically on verifying the real-time synchronization between the control screen and display screen using Firebase Firestore. The goal is to ensure changes made on the control device appear on the display device within 100ms, meeting the wedding event's live interaction requirements.

---

## Pre-Test Setup

### Requirements
- [ ] Two devices on the same or different networks (both with internet access)
- [ ] Stopwatch or timer app (for measuring sync latency)
- [ ] Video recording device (optional, for frame-by-frame analysis)
- [ ] Chrome DevTools Network tab open (for monitoring Firebase requests)

### Device Configuration
- **Display Device**: _______________
- **Control Device**: _______________
- **Network**: _______________ (WiFi name/type)
- **Firebase Project**: mkpick-b9198

### URLs
- Display URL: _______________
- Control URL: _______________

---

## Test 1: Baseline Sync Measurement

### Test 1.1: Start Action Sync Latency
**Priority**: P1 (Critical)

**Objective**: Measure time from clicking "Start Draw" to display animation beginning.

**Steps**:
1. Position both screens side-by-side (or use screen recording software)
2. Prepare stopwatch or timer
3. Click "Start Draw" on control screen
4. Measure time until display drums begin spinning
5. Repeat 10 times and record results

**Results**:

| Trial | Latency (ms) | Notes |
|-------|--------------|-------|
| 1     | _____        |       |
| 2     | _____        |       |
| 3     | _____        |       |
| 4     | _____        |       |
| 5     | _____        |       |
| 6     | _____        |       |
| 7     | _____        |       |
| 8     | _____        |       |
| 9     | _____        |       |
| 10    | _____        |       |

**Average Latency**: _____ ms
**Max Latency**: _____ ms
**Min Latency**: _____ ms

**Pass Criteria**: Average latency < 100ms, Max latency < 200ms

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

### Test 1.2: Stop Action Sync Latency
**Priority**: P1 (Critical)

**Objective**: Measure time from clicking "Stop Draw" to display deceleration beginning.

**Steps**:
1. Start a draw
2. Wait 3 seconds
3. Click "Stop Draw" on control screen
4. Measure time until display drums stop spinning and begin deceleration
5. Repeat 10 times and record results

**Results**:

| Trial | Latency (ms) | Notes |
|-------|--------------|-------|
| 1     | _____        |       |
| 2     | _____        |       |
| 3     | _____        |       |
| 4     | _____        |       |
| 5     | _____        |       |
| 6     | _____        |       |
| 7     | _____        |       |
| 8     | _____        |       |
| 9     | _____        |       |
| 10    | _____        |       |

**Average Latency**: _____ ms
**Max Latency**: _____ ms
**Min Latency**: _____ ms

**Pass Criteria**: Average latency < 100ms, Max latency < 200ms

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

### Test 1.3: Reset Action Sync Latency
**Priority**: P2

**Objective**: Measure time from clicking "Reset" to display returning to [0,0,0].

**Steps**:
1. Complete a full draw cycle
2. Click "Reset" on control screen
3. Measure time until display shows [0,0,0]
4. Repeat 5 times and record results

**Results**:

| Trial | Latency (ms) | Notes |
|-------|--------------|-------|
| 1     | _____        |       |
| 2     | _____        |       |
| 3     | _____        |       |
| 4     | _____        |       |
| 5     | _____        |       |

**Average Latency**: _____ ms

**Pass Criteria**: Average latency < 100ms

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

## Test 2: Network Conditions Testing

### Test 2.1: Same WiFi Network
**Priority**: P1

**Objective**: Verify sync performance when both devices are on the same WiFi network.

**Steps**:
1. Connect both devices to the same WiFi network
2. Check WiFi signal strength on both devices
3. Perform 5 start/stop cycles
4. Record average latency

**Results**:
- WiFi Network: _______________
- Signal Strength (Display): _______________
- Signal Strength (Control): _______________
- Average Sync Latency: _____ ms

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

### Test 2.2: Different Networks
**Priority**: P2

**Objective**: Verify sync performance when devices are on different networks (e.g., one on WiFi, one on cellular).

**Steps**:
1. Connect display device to WiFi network A
2. Connect control device to cellular network or WiFi network B
3. Perform 5 start/stop cycles
4. Record average latency

**Results**:
- Display Network: _______________
- Control Network: _______________
- Average Sync Latency: _____ ms

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

### Test 2.3: Slow Network Simulation
**Priority**: P2

**Objective**: Test behavior under poor network conditions.

**Steps**:
1. Enable network throttling in Chrome DevTools (Fast 3G or Slow 3G)
2. Perform start/stop actions
3. Observe sync behavior and latency

**Results**:
- Network Throttling: _______________
- Sync Latency: _____ ms
- Any visual delays: _______________
- User experience impact: _______________

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

## Test 3: Concurrent Actions

### Test 3.1: Rapid Consecutive Actions
**Priority**: P2

**Objective**: Verify sync remains consistent with rapid state changes.

**Steps**:
1. Perform the following sequence rapidly:
   - Start Draw → Stop Draw → Reset → Start Draw → Stop Draw → Reset
2. Observe display screen for any sync delays or skipped states
3. Check for any state desynchronization

**Expected Results**:
- [ ] Display shows all state transitions
- [ ] No states are skipped
- [ ] Final state matches control screen
- [ ] No console errors

**Actual Results**: _______________

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

### Test 3.2: Multiple Control Devices (Optional)
**Priority**: P3

**Objective**: Verify behavior with multiple control screens open simultaneously.

**Steps**:
1. Open control screen on two different devices
2. Perform actions from Device A
3. Observe sync on Device B and display screen
4. Perform actions from Device B
5. Observe sync on Device A and display screen

**Expected Results**:
- [ ] Both control screens stay in sync
- [ ] Display reflects actions from both controls
- [ ] No state conflicts or corruption

**Actual Results**: _______________

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

## Test 4: Failure & Recovery

### Test 4.1: Control Device Disconnection
**Priority**: P1

**Objective**: Verify display continues to work if control device loses connection.

**Steps**:
1. Start a draw
2. Disconnect control device from network (turn off WiFi)
3. Observe display screen
4. Reconnect control device
5. Perform additional actions

**Expected Results**:
- [ ] Display continues showing current state
- [ ] Control shows offline indicator
- [ ] After reconnection, control syncs to current state
- [ ] New actions sync correctly

**Actual Results**: _______________

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

### Test 4.2: Display Device Disconnection
**Priority**: P1

**Objective**: Verify display recovers state after reconnection.

**Steps**:
1. Start a draw
2. Disconnect display device from network
3. Perform stop action on control (display won't see it)
4. Reconnect display device
5. Observe if display syncs to stopped state

**Expected Results**:
- [ ] Display shows offline indicator when disconnected
- [ ] After reconnection, display syncs to current Firebase state
- [ ] Winning number appears correctly
- [ ] No manual refresh needed

**Actual Results**: _______________

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

### Test 4.3: Firebase Firestore Latency Spike
**Priority**: P2

**Objective**: Observe behavior during temporary Firebase delays.

**Steps**:
1. Monitor Firebase Network tab in Chrome DevTools
2. Perform multiple draw cycles
3. Look for any requests with high latency (>500ms)
4. Document impact on user experience

**Results**:
- Typical Firebase Latency: _____ ms
- Max Firebase Latency Observed: _____ ms
- Impact on User Experience: _______________

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

## Test 5: State Consistency

### Test 5.1: State Machine Validation
**Priority**: P1

**Objective**: Ensure both screens always show the same state.

**Steps**:
1. Position both screens side-by-side
2. Perform 20 random draw cycles with varied timing
3. After each action, visually confirm both screens match

**Checklist** (verify after each action):
- [ ] Status text matches on both screens
- [ ] Button enabled/disabled states match
- [ ] Winning number (when present) matches
- [ ] Animation state matches (idle/drawing/stopping/stopped)

**Mismatches Found**: _____
**Details**: _______________

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

### Test 5.2: Page Refresh Consistency
**Priority**: P2

**Objective**: Verify both screens recover to the same state after refresh.

**Steps**:
1. Start a draw (status: drawing)
2. Refresh control screen
3. Refresh display screen
4. Verify both show "drawing" state

**Repeat for each state**:
- [ ] State: idle
- [ ] State: drawing
- [ ] State: stopping
- [ ] State: stopped (with winning number)

**Actual Results**: _______________

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

## Test 6: Firebase Monitoring

### Test 6.1: Firestore Document Inspection
**Priority**: P2

**Objective**: Verify Firebase document structure and updates.

**Steps**:
1. Open Firebase Console: https://console.firebase.google.com/
2. Navigate to Firestore Database
3. Find document: `/lucky-draw/current-state`
4. Perform a draw cycle
5. Observe real-time updates in Firebase Console

**Expected Results**:
- [ ] Document structure matches LuckyDrawState interface
- [ ] Status field updates immediately
- [ ] currentDigits is [number, number, number]
- [ ] targetNumber is null or 1-320
- [ ] Timestamps are accurate

**Screenshot/Documentation**: _______________

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

### Test 6.2: Firebase Network Traffic
**Priority**: P3

**Objective**: Monitor Firebase network requests during sync.

**Steps**:
1. Open Chrome DevTools → Network tab
2. Filter by "firestore.googleapis.com"
3. Perform a full draw cycle
4. Analyze network requests

**Observations**:
- Number of requests per action: _____
- Average request time: _____ ms
- Any failed requests: _____
- WebSocket connection stable: [ ] Yes  [ ] No

**Status**: [ ] PASS  [ ] FAIL

**Notes**: _______________

---

## Test Results Summary

**Total Tests**: 13
**Tests Passed**: _____
**Tests Failed**: _____
**Tests Skipped**: _____

### Performance Summary

**Average Sync Latency (Start)**: _____ ms
**Average Sync Latency (Stop)**: _____ ms
**Average Sync Latency (Reset)**: _____ ms

**Overall Sync Performance**: [ ] Excellent (<50ms)  [ ] Good (<100ms)  [ ] Acceptable (<200ms)  [ ] Poor (>200ms)

### Critical Issues

1. _______________
2. _______________
3. _______________

### Recommendations

1. _______________
2. _______________
3. _______________

**Tester Signature**: _____________
**Date Completed**: _____________

---

## Venue-Specific Final Test Checklist

**To be completed at wedding venue 24 hours before event**:

- [ ] Both devices connected to venue WiFi
- [ ] WiFi signal strength adequate in both locations
- [ ] Sync latency tested in actual setup positions
- [ ] Backup plan in place if WiFi fails
- [ ] Firebase project quota checked (should be well within limits)
- [ ] Control device battery fully charged
- [ ] Display device connected to power

**Venue**: _______________
**WiFi Network**: _______________
**Signal Strength**: _______________
**Sync Test Results**: _______________

**Ready for Event**: [ ] Yes  [ ] No

**Notes**: _______________
