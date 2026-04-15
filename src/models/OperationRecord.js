/**
 * OperationRecord Model
 * Represents a single mathematical operation performed on the calculator.
 * @typedef {Object} OperationRecord
 * @property {number} operand1 - Primer número ingresado por el usuario.
 * @property {number} operand2 - Segundo número ingresado por el usuario.
 * @property {'add'|'subtract'} operation - Tipo de operación: 'add' para suma, 'subtract' para resta.
 * @property {number} result - Resultado de la operación.
 * @property {string} timestamp - Fecha y hora ISO8601 de la operación.
 */

export const OperationRecord = {};

const REQUIRED_FIELDS = ['operand1', 'operand2', 'operation', 'result', 'timestamp'];
const VALID_OPERATIONS = ['add', 'subtract'];

/**
 * Creates a valid OperationRecord object with all required fields.
 * @param {Object} data - The operation data
 * @param {number} data.operand1 - First operand
 * @param {number} data.operand2 - Second operand
 * @param {'add'|'subtract'} data.operation - Type of operation
 * @param {number} data.result - Result of the operation
 * @param {string} [data.timestamp] - ISO8601 timestamp (generated if not provided)
 * @returns {Object} Valid OperationRecord object
 * @throws {Error} If required field is missing or operation is invalid
 */
export function createOperationRecord(data) {
  // Validate required fields
  for (const field of REQUIRED_FIELDS) {
    if (field === 'timestamp') continue; // timestamp is optional, generated if missing
    if (!(field in data)) {
      return {
        valid: false,
        error: `Missing required field: ${field}`
      };
    }
  }

  // Validate operation type
  if (!VALID_OPERATIONS.includes(data.operation)) {
    return {
      valid: false,
      error: `Invalid operation: ${data.operation}`
    };
  }

  // Generate timestamp if not provided
  const timestamp = data.timestamp || new Date().toISOString();

  // Create and return the OperationRecord
  return {
    valid: true,
    record: {
      operand1: data.operand1,
      operand2: data.operand2,
      operation: data.operation,
      result: data.result,
      timestamp: timestamp
    }
  };
}

/**
 * Validates an OperationRecord object.
 * @param {Object} record - OperationRecord to validate
 * @returns {Object} Validation result with valid boolean and optional error message
 */
export function validateOperationRecord(record) {
  // Check if all required fields exist
  for (const field of REQUIRED_FIELDS) {
    if (!(field in record)) {
      return {
        valid: false,
        error: `Missing required field: ${field}`
      };
    }
  }

  // Validate operation is either 'add' or 'subtract'
  if (!VALID_OPERATIONS.includes(record.operation)) {
    return {
      valid: false,
      error: `Invalid operation: ${record.operation}`
    };
  }

  // Accept negative numbers and zero (validated implicitly - all numbers are valid)
  if (typeof record.operand1 !== 'number' || typeof record.operand2 !== 'number' || typeof record.result !== 'number') {
    return {
      valid: false,
      error: 'Operands and result must be numbers'
    };
  }

  return {
    valid: true,
    error: null
  };
}

/**
 * OperationRecord factory - creates OperationRecord instances
 * @param {number} operand1 - First number
 * @param {number} operand2 - Second number
 * @param {'add'|'subtract'} operation - Type of operation
 * @param {number} result - Result of the operation
 * @returns {Object} OperationRecord object
 */
export function OperationRecord(operand1, operand2, operation, result) {
  const timestamp = new Date().toISOString();
  
  const record = {
    operand1,
    operand2,
    operation,
    result,
    timestamp
  };

  const validation = validateOperationRecord(record);
  
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  return record;
}

export default {
  createOperationRecord,
  validateOperationRecord,
  OperationRecord
};

