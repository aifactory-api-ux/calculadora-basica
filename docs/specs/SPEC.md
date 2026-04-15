# SPEC.md

## 1. TECHNOLOGY STACK

- **Frontend:**
  - HTML5 (W3C Standard)
  - CSS3 (W3C Standard)
  - JavaScript ES6 (ECMAScript 2015)
- **Version Control:**
  - Git (>=2.30.0)
- **Deployment:**
  - GitHub Pages (Static Hosting)

## 2. DATA CONTRACTS

### JavaScript Data Models

#### OperationRecord

```js
/**
 * @typedef {Object} OperationRecord
 * @property {number} operand1 - Primer número ingresado por el usuario.
 * @property {number} operand2 - Segundo número ingresado por el usuario.
 * @property {'add'|'subtract'} operation - Tipo de operación: 'add' para suma, 'subtract' para resta.
 * @property {number} result - Resultado de la operación.
 * @property {string} timestamp - Fecha y hora ISO8601 de la operación.
 */
```

#### OperationInput

```js
/**
 * @typedef {Object} OperationInput
 * @property {string} operand1 - Primer número como string (entrada del usuario, validación previa).
 * @property {string} operand2 - Segundo número como string (entrada del usuario, validación previa).
 * @property {'add'|'subtract'} operation - Tipo de operación: 'add' o 'subtract'.
 */
```

#### ValidationResult

```js
/**
 * @typedef {Object} ValidationResult
 * @property {boolean} valid - Indica si la entrada es válida.
 * @property {string|null} error - Mensaje de error si la entrada no es válida, null si es válida.
 */
```

## 3. API ENDPOINTS

> **Nota:** Este proyecto es 100% frontend, sin backend ni endpoints HTTP. Toda la lógica y persistencia se realiza en el navegador, usando almacenamiento local (`localStorage`).  
> **Sin endpoints HTTP.**

## 4. FILE STRUCTURE

```
calculadora-basica-web/
├── .gitignore                # Ignora archivos y carpetas innecesarias para el control de versiones.
├── .env.example              # Plantilla de variables de entorno (no se usa, pero se incluye por requerimiento).
├── README.md                 # Documentación del proyecto, instrucciones de uso y despliegue.
├── docker-compose.yml        # Archivo de orquestación de contenedores (placeholder, no se usa en frontend puro).
├── run.sh                    # Script de inicio (placeholder, no se usa en frontend puro).
├── src/
│   ├── index.html            # Archivo HTML principal, punto de entrada de la aplicación.
│   ├── styles.css            # Estilos CSS para la interfaz de usuario.
│   ├── main.js               # Punto de entrada JavaScript, inicializa la aplicación.
│   ├── components/
│   │   ├── Calculator.js     # Lógica y renderizado del componente principal de la calculadora.
│   │   ├── History.js        # Renderizado y gestión del historial de operaciones.
│   │   └── ErrorDisplay.js   # Componente para mostrar mensajes de error.
│   ├── state/
│   │   └── useCalculator.js  # Hook personalizado para gestionar el estado y lógica de la calculadora.
│   ├── utils/
│   │   ├── validation.js     # Funciones para validar entradas del usuario.
│   │   ├── operations.js     # Funciones para realizar suma y resta.
│   │   └── storage.js        # Funciones para persistir y recuperar historial en localStorage.
│   └── models/
│       ├── OperationRecord.js   # Definición del modelo OperationRecord.
│       ├── OperationInput.js    # Definición del modelo OperationInput.
│       └── ValidationResult.js  # Definición del modelo ValidationResult.
```

### PORT TABLE

| Service | Listening Port | Path |
|---|---|---|
| (none) | (none) | (none) |

### SHARED MODULES

| Shared path | Imported by services |
|---|---|
| (none) | (none) |

## 5. ENVIRONMENT VARIABLES

| Name           | Type   | Description                                               | Example Value         |
|----------------|--------|----------------------------------------------------------|----------------------|
| PUBLIC_URL     | string | URL base para recursos estáticos (usado por GitHub Pages)| `/calculadora-basica-web/` |
| NODE_ENV       | string | Entorno de ejecución (`development` o `production`)      | `production`         |

> **Nota:** El proyecto no requiere variables de entorno para su funcionamiento, pero `.env.example` se incluye por requerimiento de infraestructura.

## 6. IMPORT CONTRACTS

### src/components/Calculator.js

```js
// Exporta el componente principal de la calculadora y sus props
export function Calculator({ onResult, onError })
```

### src/components/History.js

```js
// Exporta el componente de historial y sus props
export function History({ history })
```

### src/components/ErrorDisplay.js

```js
// Exporta el componente de error y sus props
export function ErrorDisplay({ error })
```

### src/state/useCalculator.js

```js
// Hook personalizado para la lógica y estado de la calculadora
export function useCalculator()
// Retorna: { operand1, operand2, operation, result, history, error, setOperand1, setOperand2, setOperation, calculate, clearError }
```

### src/utils/validation.js

```js
export function validateOperationInput(input) // input: OperationInput → ValidationResult
```

### src/utils/operations.js

```js
export function add(a, b)      // a: number, b: number → number
export function subtract(a, b) // a: number, b: number → number
```

### src/utils/storage.js

```js
export function saveHistory(history)   // history: OperationRecord[] → void
export function loadHistory()          // → OperationRecord[]
```

### src/models/OperationRecord.js

```js
// Modelo de registro de operación
export const OperationRecord
```

### src/models/OperationInput.js

```js
// Modelo de entrada de operación
export const OperationInput
```

### src/models/ValidationResult.js

```js
// Modelo de resultado de validación
export const ValidationResult
```

### src/main.js

```js
// Punto de entrada, monta la aplicación
import { Calculator } from './components/Calculator.js'
import { History } from './components/History.js'
import { ErrorDisplay } from './components/ErrorDisplay.js'
import { useCalculator } from './state/useCalculator.js'
```

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### State Hook

```js
useCalculator() → {
  operand1,           // string, valor actual del primer operando
  operand2,           // string, valor actual del segundo operando
  operation,          // 'add' | 'subtract', operación seleccionada
  result,             // number | null, resultado de la operación actual
  history,            // OperationRecord[], historial de operaciones
  error,              // string | null, mensaje de error actual
  setOperand1,        // (value: string) => void, actualiza operand1
  setOperand2,        // (value: string) => void, actualiza operand2
  setOperation,       // (value: 'add'|'subtract') => void, actualiza operación
  calculate,          // () => void, ejecuta la operación y actualiza resultado/historial
  clearError          // () => void, limpia el mensaje de error
}
```

### Componentes y sus props

```
Calculator  props: { onResult: (OperationRecord) => void, onError: (string) => void }
History     props: { history: OperationRecord[] }
ErrorDisplay props: { error: string | null }
```

## 8. FILE EXTENSION CONVENTION

- Todos los archivos de frontend usan extensión `.js` para JavaScript ES6.
- No se utiliza TypeScript ni JSX/TSX.
- **Entry point:** `/src/main.js` (referenciado en `<script src="/src/main.js"></script>` en `index.html`)
- Todos los archivos de componentes, hooks y utilidades usan `.js`.
- Los modelos de datos se definen en archivos `.js` bajo `src/models/`.

---

**Resumen de convenciones:**
- No se usan endpoints HTTP ni backend.
- Todos los modelos, hooks y componentes usan los nombres y firmas especificados arriba.
- El historial de operaciones se almacena en `localStorage` bajo la clave `calculator_history`.
- El despliegue se realiza en GitHub Pages, usando la carpeta `src/` como raíz de recursos estáticos.
- Los nombres de funciones, props y modelos deben coincidir exactamente con los definidos en este documento.