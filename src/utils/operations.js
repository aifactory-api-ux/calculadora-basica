/**
 * @fileoverview Operations Utility
 * Funciones para realizar operaciones aritméticas básicas: suma y resta.
 */

/**
 * Realiza la suma de dos números.
 * @param {number} a - Primernumber.add(a, b)
 * @returns {number} La suma de a y b.
 * @throws {Error} Si los parámetros no son números válidos.
 */
export function add(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both operands must be valid numbers');
  }
  if (isNaN(a) || isNaN(b)) {
    throw new Error('Both operands must be valid numbers');
  }
  return a + b;
}

/**
 * Realiza la resta de dos números.
 * @param {number} a - Primer número (minuendo).
 * @param {number} b - Segundo número (sustraendo).
 * @returns {number} La diferencia de a menos b.
 * @throws {Error} Si los parámetros no son números válidos.
 */
export function subtract(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both operands must be valid numbers');
  }
  if (isNaN(a) || isNaN(b)) {
    throw new Error('Both operands must be valid numbers');
  }
  return a - b;
}

export default {
  add,
  subtract
};
