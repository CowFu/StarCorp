# StarCorp - Code Issues and Recommendations

This document outlines obvious issues found in the StarCorp codebase during analysis.

## Critical Issues

### 1. Variable Naming Errors & Typos

**Location:** `StarCorp.js`

- **Line 45**: `enemySheilds` should be `enemyShields` (misspelled, inconsistent with usage elsewhere)
- **Line 47**: `scienceReamining` should be `scienceRemaining`
- **Line 541**: `enemyShip.currentshields` should be `enemyShip.currentShields` (incorrect case)
- **Line 164**: `money` variable is used but never declared globally (should use `resources[0]`)

**Impact:** These typos can cause runtime errors and make the code harder to maintain.

---

### 2. Global Variable Pollution

**Location:** `StarCorp.js` (multiple locations: lines 170, 184, 211, 224, 575, etc.)

**Issue:** Loop variables use `i` without `var`, `let`, or `const` declaration, polluting the global scope.

```javascript
// Bad (current)
for(i = 0; i <= 9; i++) { ... }

// Good (recommended)
for(let i = 0; i <= 9; i++) { ... }
```

**Impact:** Can cause unexpected behavior when nested loops are used and makes debugging difficult.

---

### 3. Unimplemented Save/Load Functionality

**Location:** `StarCorp.js:202-208`

**Issue:** Save and Load buttons exist in the UI but don't actually save or load game state.

```javascript
function saveClick() { //menubar save button
    toLog("Saved!");  // Does nothing
}

function loadClick() { //Menubar load button
    toLog("Loaded");  // Does nothing
}
```

**Recommendation:** Implement localStorage or another persistence mechanism.

---

### 4. Undefined Variables in Reset Function

**Location:** `StarCorp.js:214-217`

**Issue:** References to `farms`, `farmcost`, and `currentLog` that are never defined anywhere in the codebase.

```javascript
farms = 0;
farmcost = 10;
currentLog = 0;
```

**Impact:** Will throw ReferenceError when reset is clicked.

---

## HTML Issues

### 5. HTML Syntax Issues

**Location:** `StarCorp.html`

- **Line 26**: `class="combatBar visable"` should be `visible` (typo)
- **Lines 2, 3, 6, 8**: Inconsistent uppercase HTML tags (`<HTML>`, `<HEAD>`, `<BODY>`) - should use lowercase for HTML5
- **Line 32**: Extra closing `</div>` tag that doesn't match opening structure

**Impact:** Typo prevents CSS styling from working; uppercase tags are outdated convention.

---

## CSS Issues

### 6. Empty CSS Rule

**Location:** `StarCorp.css:5-7`

```css
.logo {

}
```

**Issue:** Empty CSS rule serves no purpose.

---

### 7. Unused CSS Classes

**Location:** `StarCorp.css:252-259`

**Issue:** `.playerDamageText` class is defined but never used in HTML or JavaScript.

---

### 8. Deprecated CSS Property

**Location:** `StarCorp.css:25, 60, 72`

**Issue:** `cursor: hand;` is deprecated and non-standard. Only `cursor: pointer;` is needed.

---

## Code Quality Issues

### 9. No Strict Mode

**Location:** `StarCorp.js` (entire file)

**Issue:** JavaScript file doesn't use `"use strict";` at the top.

**Recommendation:** Add strict mode to catch common coding mistakes and "unsafe" actions.

---

### 10. Hardcoded HTML Strings in JavaScript

**Location:** Multiple locations in `StarCorp.js` (lines 237-247, 259, 266, 273, 279, 286, 332-356)

**Issue:** Large HTML strings embedded directly in JavaScript code.

**Example:**
```javascript
var htmlOutput = "<h3>Mission menu!</h3>";
```

**Recommendation:** Use template literals, separate HTML templates, or a templating engine.

---

### 11. Magic Numbers Throughout Code

**Location:** Throughout `StarCorp.js`

**Issue:** No constants defined for commonly used values.

**Examples:**
- Line 565: `100 + Math.floor(...)` - what does 100 represent?
- Line 451: `Math.pow((playerShip.shields + 1) * 10, 2)` - what do these numbers mean?
- Line 594: `500` - tick interval in milliseconds

**Recommendation:** Define named constants at the top of the file.

---

### 12. Incomplete Game Features

**Location:** `StarCorp.js:554-558`

**Issue:** Game states 2 (exploration) and 3 (science) are defined but completely empty.

```javascript
} else if (gameState == 2 ) { //exploration

} else if (gameState == 3 ) { //science

}
```

---

### 13. Unused Data Structures

**Location:** `StarCorp.js`

- **Lines 53-64**: `crew` object is defined but never actually used in game logic
- **Line 103**: `ships.names` array only has one entry and is never referenced
- **Lines 66-99**: Extensive `rooms` array with detailed stats but minimal usage

**Impact:** Dead code increases file size and confusion.

---

### 14. No Error Handling

**Location:** Entire codebase

**Issue:** No try-catch blocks anywhere. Functions don't validate inputs.

**Example:** `addResource()`, `addRoom()`, `drawEnemy()`, etc. could receive invalid parameters.

---

### 15. No Input Validation

**Location:** Multiple functions

**Issue:** Functions don't check if parameters are valid before using them.

**Examples:**
- `drawEnemy(500)` - undefined array access returns undefined silently
- `addResource(resource, number)` - no check if resource index is valid
- `systemSelect(choice, quiet)` - choice could be any value

---

## Code Structure Issues

### 16. Monolithic File Structure

**Issue:** All game logic in a single 599-line file.

**Recommendation:** Split into modules:
- `game-state.js` - game state management
- `ui.js` - UI rendering and updates
- `combat.js` - combat system
- `ship.js` - ship management
- `utils.js` - utility functions

---

### 17. Lack of Documentation

**Issue:** No JSDoc comments explaining:
- Function parameters
- Return values
- Expected behavior
- Complex calculations

---

### 18. Inconsistent Naming Conventions

**Examples:**
- `toLog()` vs `writeLog()` vs `combatLog()` - inconsistent verb placement
- `maxCurrentShields` vs `currentShields` - unclear naming
- `scienceReamining` - spelling error

---

## Performance Issues

### 19. Inefficient DOM Manipulation

**Location:** `statUpdate()` function runs every 500ms

**Issue:** Updates DOM elements even when values haven't changed.

**Recommendation:** Only update DOM when values actually change.

---

### 20. Global setInterval Without Cleanup

**Location:** `StarCorp.js:594-598`

**Issue:** setInterval runs without any way to pause or stop it.

**Recommendation:** Store interval ID and provide pause/resume functionality.

---

## Accessibility Issues

### 21. No ARIA Labels

**Issue:** Interactive elements lack proper ARIA labels for screen readers.

**Location:** `StarCorp.html` - all clickable spans

---

### 22. No Keyboard Navigation

**Issue:** Game relies entirely on mouse clicks with onClick handlers.

**Recommendation:** Add keyboard event handlers and focus management.

---

## Browser Compatibility

### 23. Vendor Prefixes Inconsistency

**Location:** `StarCorp.css:125-133`

**Issue:** Some properties have vendor prefixes, others don't. Inconsistent coverage.

---

## Security Considerations

### 24. No Content Security Policy

**Issue:** No CSP meta tag to prevent XSS attacks.

**Recommendation:** Add appropriate CSP headers or meta tags.

---

## Minor Issues

### 25. Commented-Out Code

**Location:**
- `StarCorp.css`: Lines 80, 92, 104, 164 (commented background-color)
- `scratchpad.txt`: Line 2 (`//devClick();`)

**Recommendation:** Remove commented code or document why it's kept.

---

### 26. Inconsistent String Quotes

**Issue:** Mix of single and double quotes throughout JavaScript.

**Recommendation:** Choose one style and stick to it (prefer single quotes or use Prettier).

---

### 27. Missing Semicolons

**Location:** Various locations (JavaScript has automatic semicolon insertion, but explicit is better)

**Example:** Line 166 - missing semicolon after `}` in testClick function

---

## Recommendations Summary

### High Priority
1. Fix variable naming errors and typos
2. Implement save/load functionality
3. Add strict mode
4. Fix global variable pollution (use let/const)
5. Implement proper error handling

### Medium Priority
6. Remove unused code (crew object, ships.names, etc.)
7. Extract hardcoded HTML to templates
8. Define constants for magic numbers
9. Add input validation
10. Improve DOM update efficiency

### Low Priority
11. Split into modular files
12. Add JSDoc documentation
13. Implement keyboard navigation
14. Add ARIA labels
15. Clean up commented code

---

## Notes

This is a learning project which is great! The game has a solid foundation with interesting mechanics. Addressing these issues will make it more maintainable, performant, and professional. Consider tackling issues in priority order for maximum impact.
