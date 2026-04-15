/**
 * @fileoverview History Component
 * Componente para mostrar el historial de operaciones realizadas.
 */

/**
 * Componente que renderiza el historial de operaciones.
 * Muestra una lista de todas las operaciones realizadas con su resultado.
 * @param {Object} props - Props del componente
 * @param {Array<OperationRecord>} props.history - Array de registros de operaciones
 * @returns {HTMLElement} Elemento con el historial de operaciones
 */
export function History({ history }) {
  // Crear contenedor principal
  const container = document.createElement('div');
  container.className = 'history-container';

  // Título del historial
  const title = document.createElement('h3');
  title.className = 'history-title';
  title.textContent = 'Historial de Operaciones';
  container.appendChild(title);

  // Verificar si hay historial
  if (!history || history.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'history-empty';
    emptyMessage.textContent = 'No hay operaciones realizadas aún.';
    container.appendChild(emptyMessage);
    return container;
  }

  // Crear lista de operaciones
  const list = document.createElement('ul');
  list.className = 'history-list';
  list.setAttribute('role', 'list');

  // Renderizar cada operación en orden inverso (más reciente primero)
  const reversedHistory = [...history].reverse();

  reversedHistory.forEach((record, index) => {
    const item = document.createElement('li');
    item.className = 'history-item';

    // Formatear operación para mostrar
    const operationSymbol = record.operation === 'add' ? '+' : '−';
    const operationLabel = record.operation === 'add' ? 'Sumar' : 'Restar';

    // Crear contenido de la operación
    const operationText = document.createElement('span');
    operationText.className = 'history-operation-text';
    operationText.innerHTML = `${record.operand1} ${operationSymbol} ${record.operand2} = <strong>${record.result}</strong>`;

    // Crear etiqueta de tipo de operación
    const operationType = document.createElement('span');
    operationType.className = 'history-operation-type';
    operationType.textContent = operationLabel;

    // Crear marca de tiempo
    const timestamp = document.createElement('span');
    timestamp.className = 'history-timestamp';
    try {
      const date = new Date(record.timestamp);
      timestamp.textContent = date.toLocaleString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      timestamp.textContent = record.timestamp || '';
    }

    // Ensamblar el item
    item.appendChild(operationType);
    item.appendChild(operationText);
    item.appendChild(timestamp);

    list.appendChild(item);
  });

  container.appendChild(list);

  return container;
}

export default History;
