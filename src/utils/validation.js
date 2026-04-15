/**
 * @fileoverview Validation Utility
 * Funciones para validar entradas del usuario para la calculadora.
 */

import { ValidationResult } from '../models/ValidationResult.js';

/**
 * Valida que un string representa un número válido.
 * @param {string} value - El valor a validar.
 * @returns {boolean} True si es un número válido, false en caso contrario.
 */
function isValidNumber(value) {
  if (typeof value !== 'string') {
    return false;
  }
  
  const trimmed = value.trim();
  
  if (trimmed === '') {
    return false;
  }
  
  const number = Number(trimmed);
  return !isNaN(number) && isFinite(number);
}

/**
 * Valida que la operación sea 'add' o 'subtract'.
 * @param {string} operation - La operación a validar.
 * @returns {boolean} True si es una operación válida, false en caso contrario.
 */
function isValidOperation(operation) {
  return operation === 'add' || operation === 'subtract';
}

/**
 * Valida los datos de entrada de una operación de calculadora.
 * @param {Object} input - Datos de entrada de la operación.
 * @param {string} input.operand1 - Primer número como string.
 * @param {string} input.operand2 - Segundo número como string.
 * @param {string} input.operation - Tipo de operación: 'add' o 'subtract'.
 * @returns {Object} ValidationResult con el resultado de la validación.
 */
export function validateOperationInput(input) {
  // Verificar que input existe
  if (!input || typeof input !== 'object') {
    return ValidationResult.create({
      valid: false,
      error: 'Input is required'
    });
  }

  const { operand1, operand2, operation } = input;

  // Validar operation (primero porque es requerido)
  if (operation === undefined || operation === null) {
    return ValidationResult.create({
      valid: false,
      error: 'operation is required'
    });
  }

  if (typeof operation !== 'string') {
    return ValidationResult.create({
      valid: false,
      error: 'operation is required'
    });
  }

  if (!isValidOperation(operation)) {
    return ValidationResult.create({
      valid: false,
      error: 'operation is required'
    });
  }

  // Validar operand1
  if (operand1 === undefined || operand1 === null) {
    return ValidationResult.create({
      valid: false,
      error: 'operand1 must be a valid number'
    });
  }

  if (!isValidNumber(operand1)) {
    return ValidationResult.create({
      valid: false,
      error: 'operand1 must be a valid number'
    });
  }

  // Validar operand2
  if (operand2 === undefined || operand2 === null) {
    return ValidationResult.create({
      valid: false,
      error: 'operand2 must be a valid number'
    });
  }

  if (!isValidNumber(operand2)) {
    return ValidationResult.create({
      valid: false,
      error: 'operand2 must be a valid number'
    });
  }

  // Todos los datos son válidos
  return ValidationResult.create({
    valid: true,
    error: null
  });
}

export default validateOperationInput;
