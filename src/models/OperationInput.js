export const OperationInput = {};
/**
 * @fileoverview OperationInput Model
 * Modelo de entrada de operación con validación.
 */

/**
 * Crea una instancia de OperationInput con validación.
 * @param {Object} params - Parámetros de entrada
 * @param {string} [params.operand1] - Primer operando como string
 * @param {string} [params.operand2] - Segundo operando como string
 * @param {string} [params.operation] - Tipo de operación ('add' o 'subtract')
 * @returns {Object} Objeto con propiedades valid, error, fields, y optionally operand1, operand2, operation
 */
export const OperationInput = {
  /**
   * Crea y valida un OperationInput
   * @param {Object} input - Datos de entrada
   * @returns {Object} Resultado de validación con valid, error, fields, operand1, operand2, operation
   */
  create(input) {
    const { operand1, operand2, operation } = input || {};

    // Verificar operand1
    if (operand1 === undefined || operand1 === null || operand1 === '') {
      return {
        valid: false,
        error: 'Missing required field: operand1'
      };
    }

    // Verificar operand2
    if (operand2 === undefined || operand2 === null || operand2 === '') {
      return {
        valid: false,
        error: 'Missing required field: operand2'
      };
    }

    // Verificar operation
    if (operation !== 'add' && operation !== 'subtract') {
      return {
        valid: false,
        error: `Invalid operation: ${operation}`
      };
    }

    // Trim operands y aceptar valores numéricos con espacios
    const trimmedOperand1 = typeof operand1 === 'string' ? operand1.trim() : operand1;
    const trimmedOperand2 = typeof operand2 === 'string' ? operand2.trim() : operand2;

    return {
      valid: true,
      fields: ['operand1', 'operand2', 'operation'],
      operand1: trimmedOperand1,
      operand2: trimmedOperand2,
      operation: operation
    };
  }
};

export default OperationInput;
