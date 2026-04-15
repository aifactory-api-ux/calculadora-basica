# DEVELOPMENT PLAN: Calculadora Basica

## 1. ARCHITECTURE OVERVIEW

**Components:**
- **Frontend (Monolithic, Static):**
  - HTML5: Structure and markup (`src/index.html`)
  - CSS3: Styling and responsive layout (`src/styles.css`)
  - JavaScript ES6: Application logic, state management, and UI interaction (`src/main.js` and modularized components/hooks/utils/models)

**Models (from SPEC.md):**
- `OperationRecord`: { operand1: number, operand2: number, operation: 'add'|'subtract', result: number, timestamp: string }
- `OperationInput`: { operand1: string, operand2: string, operation: 'add'|'subtract' }
- `ValidationResult`: { valid: boolean, error: string|null }

**Components & Hooks:**
- `Calculator`: Main calculator UI and logic
- `History`: Displays operation history
- `ErrorDisplay`: Shows validation errors
- `useCalculator`: Custom hook for state and logic

**Utilities:**
- `validation.js`: Input validation
- `operations.js`: Add and subtract functions
- `storage.js`: localStorage persistence for history

**File Structure (from SPEC.md):**
```
calculadora-basica-web/
├── .gitignore
├── .env.example
├── README.md
├── docker-compose.yml
├── run.sh
├── src/
│   ├── index.html
│   ├── styles.css
│   ├── main.js
│   ├── components/
│   │   ├── Calculator.js
│   │   ├── History.js
│   │   └── ErrorDisplay.js
│   ├── state/
│   │   └── useCalculator.js
│   ├── utils/
│   │   ├── validation.js
│   │   ├── operations.js
│   │   └── storage.js
│   └── models/
│       ├── OperationRecord.js
│       ├── OperationInput.js
│       └── ValidationResult.js
```

**No backend, no HTTP endpoints.**  
**Deployment:** GitHub Pages (static hosting).

---

## 2. ACCEPTANCE CRITERIA

1. The application allows users to input two numbers, select "Sumar" or "Restar", and displays the correct result for both integer and decimal inputs.
2. Invalid inputs (empty fields, non-numeric values) trigger clear error messages, which disappear once the input is corrected.
3. The UI is minimal, functional, and responsive, working correctly on desktop and mobile browsers.
4. The codebase strictly matches the file structure, models, and contracts defined in SPEC.md; no extra features or files are present.
5. **Frontend UX Clarification:** No specialized/polished visual finish is required; a functional/basic UI is sufficient. (Assumption based on requirements and lack of explicit premium UX demand.)

---

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)

- **Role:** role-fe (frontend_developer) — All executable items except infrastructure
- **Role:** role-devops (devops_support) — Infrastructure & deployment item

---

## 3. EXECUTABLE ITEMS

---

### ITEM 1: Foundation — Data Models, Utility Functions, and Contracts

**Goal:**  
Implement all shared data models, validation, arithmetic, and storage utilities as per SPEC.md. These are the foundational modules that all other components and hooks will import.

**Files to create:**
- src/models/OperationRecord.js
- src/models/OperationInput.js
- src/models/ValidationResult.js
- src/utils/validation.js
- src/utils/operations.js
- src/utils/storage.js

**Tests required:**
- src/utils/__tests__/validation.test.js: Test `validateOperationInput` for valid/invalid inputs.
- src/utils/__tests__/operations.test.js: Test `add` and `subtract` with integers and decimals.
- src/utils/__tests__/storage.test.js: Test `saveHistory` and `loadHistory` with mock localStorage.

**Dependencies:** None

**Validation:**  
- Run all utility and model tests in `src/utils/__tests__/` and confirm all pass.
- Confirm all exports match the import contracts in SPEC.md.

**Role:** role-fe (frontend_developer)

---

### ITEM 2: State Management Hook

**Goal:**  
Implement the custom hook `useCalculator` for managing calculator state, logic, and interaction with utilities and storage, as per SPEC.md.

**Files to create:**
- src/state/useCalculator.js

**Tests required:**
- src/state/__tests__/useCalculator.test.js: Test state transitions, calculation, error handling, and history updates.

**Dependencies:** Item 1

**Validation:**  
- Run hook tests in `src/state/__tests__/` and confirm correct state transitions and logic.
- Confirm the hook's return object matches the contract in SPEC.md.

**Role:** role-fe (frontend_developer)

---

### ITEM 3: UI Components

**Goal:**  
Implement all UI components as per SPEC.md: Calculator (main UI and logic), History (operation history display), and ErrorDisplay (error messages).

**Files to create:**
- src/components/Calculator.js
- src/components/History.js
- src/components/ErrorDisplay.js

**Tests required:**
- src/components/__tests__/Calculator.test.js: Test rendering, input, button actions, and callback props.
- src/components/__tests__/History.test.js: Test rendering of operation history.
- src/components/__tests__/ErrorDisplay.test.js: Test error message display and clearing.

**Dependencies:** Item 1, Item 2

**Validation:**  
- Run component tests in `src/components/__tests__/` and confirm correct rendering and behavior.
- Confirm all component props and exports match the contracts in SPEC.md.

**Role:** role-fe (frontend_developer)

---

### ITEM 4: Application Entry Point and Styling

**Goal:**  
Implement the application entry point, HTML structure, and CSS styling. Mount the Calculator, History, and ErrorDisplay components, and ensure the UI is minimal, functional, and responsive.

**Files to create:**
- src/index.html
- src/styles.css
- src/main.js

**Tests required:**
- src/__tests__/main.test.js: Test that the app mounts and renders all components, and that user interactions flow end-to-end.

**Dependencies:** Item 1, Item 2, Item 3

**Validation:**  
- Open `src/index.html` in a browser and verify the calculator works end-to-end.
- Run main entry point tests and confirm all pass.
- Confirm the UI is functional and responsive on desktop and mobile.

**Role:** role-fe (frontend_developer)

---

### ITEM 5: Infrastructure & Deployment

**Goal:**  
Provide all infrastructure and documentation files for local development, CI/CD, and deployment to GitHub Pages. Ensure zero manual steps: clone → `./run.sh` → working app.

**Files to create:**
- .gitignore
- .env.example
- README.md
- docker-compose.yml
- run.sh

**Dependencies:** All previous items

**Validation:**  
- Run `./run.sh` and confirm the app builds and is accessible via the expected URL.
- Confirm all files are present and match the required structure.
- README.md includes clear instructions for setup, usage, and deployment.

**Role:** role-devops (devops_support)

---

**End of plan.**