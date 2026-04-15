/**
 * @fileoverview useCalculator Hook
 * Custom hook para gestionar el estado y lógica de la calculadora.
 */

import { validateOperationInput } from '../utils/validation.js';
import { add, subtract } from '../utils/operations.js';
import { saveHistory, loadHistory } from '../utils/storage.js';
import { createOperationRecord } from '../models/OperationRecord.js';

/**
 * Hook personalizado para gestionar el estado y lógica de la calculadora.
 * Maneja operandos, operación seleccionada, resultado, historial y errores.
 * Persiste el historial en localStorage.
 * 
 * @returns {Object} Estado y funciones del hook
 * @returns {string} operand1 - Primer operando como string
 * @returns {string} operand2 - Segundo operando como string
 * @returns {string} operation - Operación seleccionada ('add' o 'subtract')
 * @returns {number|null} result - Resultado de la operación actual
 * @returns {Array} history - Historial de operaciones realizadas
 * @returns {string|null} error - Mensaje de error actual
 * @returns {Function} setOperand1 - Función para actualizar el primer operando
 * @returns {Function} setOperand2 - Función para actualizar el segundo operando
 * @returns {Function} setOperation - Función para actualizar la operación
 * @returns {Function} calculate - Función para ejecutar la operación
 * @returns {Function} clearError - Función para limpiar errores
 */
export function useCalculator() {
  // Estado interno del hook
  let state = {
    operand1: '',
    operand2: '',
    operation: 'add',
    result: null,
    history: [],
    error: null
  };

  // State listeners for reactivity
  const listeners = [];

  // Load history from localStorage on initialization
  try {
    const storedHistory = loadHistory();
    if (Array.isArray(storedHistory) && storedHistory.length > 0) {
      state.history = storedHistory;
    }
  } catch (e) {
    // Start with empty history if localStorage fails
    state.history = [];
  }

  /**
   * Notifica a todos los listeners del cambio de estado.
   */
  function notifyListeners() {
    listeners.forEach(listener => listener(state));
  }

  /**
   * Función para suscribir listeners al estado.
   * @param {Function} listener - Función a llamar cuando cambie el estado
   * @returns {Function} Función para cancelar la suscripción
   */
  function subscribe(listener) {
    listeners.push(listener);
    return () => {
      const index = listeners.indexOf(listener);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }

  /**
   * Obtiene el estado actual.
   * @returns {Object} Copia del estado actual
   */
  function getState() {
    return { ...state };
  }

  /**
   * Actualiza el primer operando.
   * @param {string} value - Nuevo valor del primer operando
   */
  function setOperand1(value) {
    state.operand1 = value;
    // Clear error when user starts typing
    if (state.error) {
      state.error = null;
    }
    notifyListeners();
  }

  /**
   * Actualiza el segundo operando.
   * @param {string} value - Nuevo valor del segundo operando
   */
  function setOperand2(value) {
    state.operand2 = value;
    // Clear error when user starts typing
    if (state.error) {
      state.error = null;
    }
    notifyListeners();
  }

  /**
   * Actualiza la operación seleccionada.
   * @param {string} value - Nueva operación ('add' o 'subtract')
   */
  function setOperation(value) {
    if (value === 'add' || value === 'subtract') {
      state.operation = value;
      // Clear error when user changes operation
      if (state.error) {
        state.error = null;
      }
      notifyListeners();
    }
  }

  /**
   * Ejecuta la operación matemática con los operandos actuales.
   * Valida los inputs, calcula el resultado y actualiza el historial.
   */
  function calculate() {
    // Create input object for validation
    const input = {
      operand1: state.operand1,
      operand2: state.operand2,
      operation: state.operation
    };

    // Validate input
    const validation = validateOperationInput(input);

    if (!validation.valid) {
      // Map validation errors to user-friendly messages
      let errorMessage = validation.error || 'Error de validación';
      
      if (errorMessage.includes('operand1')) {
        errorMessage = 'El primer número no es válido.';
      } else if (errorMessage.includes('operand2')) {
        errorMessage = 'El segundo número no es válido.';
      } else if (errorMessage.includes('operation')) {
        errorMessage = 'La operación seleccionada no es válida.';
      }
      
      state.error = errorMessage;
      state.result = null;
      notifyListeners();
      return;
    }

    // Parse operands as numbers
    const num1 = parseFloat(state.operand1.trim());
    const num2 = parseFloat(state.operand2.trim());

    // Perform operation
    let result;
    try {
      if (state.operation === 'add') {
        result = add(num1, num2);
      } else if (state.operation === 'subtract') {
        result = subtract(num1, num2);
      } else {
        state.error = 'La operación seleccionada no es válida.';
        state.result = null;
        notifyListeners();
        return;
      }
    } catch (e) {
      state.error = 'Error al realizar la operación.';
      state.result = null;
      notifyListeners();
      return;
    }

    // Create operation record
    const recordResult = createOperationRecord({
      operand1: num1,
      operand2: num2,
      operation: state.operation,
      result: result
    });

    if (!recordResult.valid) {
      state.error = 'Error al crear el registro de operación.';
      state.result = null;
      notifyListeners();
      return;
    }

    // Update state with result
    state.result = result;
    state.error = null;

    // Add to history
    state.history = [...state.history, recordResult.record];

    // Persist history to localStorage
    saveHistory(state.history);

    notifyListeners();
  }

  /**
   * Limpia el mensaje de error actual.
   */
  function clearError() {
    state.error = null;
    notifyListeners();
  }

  // Return the API
  return {
    subscribe,
    getState,
    setOperand1,
    setOperand2,
    setOperation,
    calculate,
    clearError,
    // Getter properties (these call getState internally when used)
    get operand1() { return state.operand1; },
    get operand2() { return state.operand2; },
    get operation() { return state.operation; },
    get result() { return state.result; },
    get history() { return [...state.history]; },
    get error() { return state.error; }
  };
}

export default useCalculator;
