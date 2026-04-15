/**
 * @fileoverview Calculator Component
 * Componente principal de la calculadora con toda la lógica de UI e interacción.
 */

import { useCalculator } from '../state/useCalculator.js';
import { ErrorDisplay } from './ErrorDisplay.js';
import { History } from './History.js';

/**
 * Componente principal de la calculadora.
 * Maneja la entrada de datos, selección de operación y muestra resultados.
 * @param {Object} props - Props del componente
 * @param {Function} [props.onResult] - Callback cuando se obtiene un resultado
 * @param {Function} [props.onError] - Callback cuando ocurre un error
 * @returns {HTMLElement} Elemento de la calculadora
 */
export function Calculator({ onResult, onError }) {
  // Usar el hook de calculadora
  const calculator = useCalculator();

  // Estado local para renderizado reactivo
  let render;

  // Función para re-renderizar el componente
  function renderComponent() {
    const state = calculator.getState();
    const container = createContainer(state);
    
    // Reemplazar contenido del contenedor
    const parent = document.querySelector('.calculator-app');
    if (parent) {
      parent.innerHTML = '';
      parent.appendChild(container);
    }
    
    return container;
  }

  // Suscribirse a cambios de estado
  calculator.subscribe(() => {
    renderComponent();
  });

  /**
   * Crea el contenedor principal de la calculadora
   * @param {Object} state - Estado actual de la calculadora
   * @returns {HTMLElement} Contenedor armado
   */
  function createContainer(state) {
    // Contenedor principal
    const container = document.createElement('div');
    container.className = 'calculator-container';

    // Título
    const title = document.createElement('h1');
    title.className = 'calculator-title';
    title.textContent = 'Calculadora Básica';
    container.appendChild(title);

    // Sección de calculadora
    const calculatorSection = document.createElement('div');
    calculatorSection.className = 'calculator-section';

    // Campo para primer operando
    const operand1Label = document.createElement('label');
    operand1Label.setAttribute('for', 'operand1');
    operand1Label.textContent = 'Primer Número:';

    const operand1Input = document.createElement('input');
    operand1Input.type = 'text';
    operand1Input.id = 'operand1';
    operand1Input.className = 'calculator-input';
    operand1Input.placeholder = 'Ingrese el primer número';
    operand1Input.value = state.operand1;
    operand1Input.setAttribute('inputmode', 'decimal');
    operand1Input.setAttribute('autocomplete', 'off');
    operand1Input.addEventListener('input', (e) => {
      calculator.setOperand1(e.target.value);
    });

    // Campo para segundo operando
    const operand2Label = document.createElement('label');
    operand2Label.setAttribute('for', 'operand2');
    operand2Label.textContent = 'Segundo Número:';

    const operand2Input = document.createElement('input');
    operand2Input.type = 'text';
    operand2Input.id = 'operand2';
    operand2Input.className = 'calculator-input';
    operand2Input.placeholder = 'Ingrese el segundo número';
    operand2Input.value = state.operand2;
    operand2Input.setAttribute('inputmode', 'decimal');
    operand2Input.setAttribute('autocomplete', 'off');
    operand2Input.addEventListener('input', (e) => {
      calculator.setOperand2(e.target.value);
    });

    // Selector de operación
    const operationLabel = document.createElement('label');
    operationLabel.setAttribute('for', 'operation');
    operationLabel.textContent = 'Operación:';

    const operationSelect = document.createElement('select');
    operationSelect.id = 'operation';
    operationSelect.className = 'calculator-select';

    const addOption = document.createElement('option');
    addOption.value = 'add';
    addOption.textContent = 'Sumar (+)';
    addOption.selected = state.operation === 'add';

    const subtractOption = document.createElement('option');
    subtractOption.value = 'subtract';
    subtractOption.textContent = 'Restar (−)';
    subtractOption.selected = state.operation === 'subtract';

    operationSelect.appendChild(addOption);
    operationSelect.appendChild(subtractOption);
    operationSelect.addEventListener('change', (e) => {
      calculator.setOperation(e.target.value);
    });

    // Botón de calcular
    const calculateButton = document.createElement('button');
    calculateButton.type = 'button';
    calculateButton.className = 'calculator-button calculate-btn';
    calculateButton.textContent = 'Calcular';
    calculateButton.addEventListener('click', () => {
      calculator.calculate();
      const currentState = calculator.getState();
      if (currentState.result !== null && onResult) {
        const lastRecord = currentState.history[currentState.history.length - 1];
        onResult(lastRecord);
      }
      if (currentState.error && onError) {
        onError(currentState.error);
      }
    });

    // Ensamblar sección de calculadora
    calculatorSection.appendChild(operand1Label);
    calculatorSection.appendChild(operand1Input);
    calculatorSection.appendChild(operand2Label);
    calculatorSection.appendChild(operand2Input);
    calculatorSection.appendChild(operationLabel);
    calculatorSection.appendChild(operationSelect);
    calculatorSection.appendChild(calculateButton);
    container.appendChild(calculatorSection);

    // Sección de resultado
    if (state.result !== null) {
      const resultSection = document.createElement('div');
      resultSection.className = 'result-section';

      const resultLabel = document.createElement('span');
      resultLabel.className = 'result-label';
      resultLabel.textContent = 'Resultado:';

      const resultValue = document.createElement('span');
      resultValue.className = 'result-value';
      resultValue.textContent = state.result;

      resultSection.appendChild(resultLabel);
      resultSection.appendChild(resultValue);
      container.appendChild(resultSection);
    }

    // Sección de error
    const errorContainer = document.createElement('div');
    errorContainer.className = 'error-container';
    if (state.error) {
      const errorDisplay = ErrorDisplay({ error: state.error });
      if (errorDisplay) {
        errorContainer.appendChild(errorDisplay);
      }
    }
    container.appendChild(errorContainer);

    // Sección de historial
    const historyContainer = document.createElement('div');
    historyContainer.className = 'history-section';
    const historyComponent = History({ history: state.history });
    historyContainer.appendChild(historyComponent);
    container.appendChild(historyContainer);

    return container;
  }

  // Render inicial
  return renderComponent();
}

export default Calculator;
