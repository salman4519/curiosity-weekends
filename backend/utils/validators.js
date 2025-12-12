// Validation utilities

/**
 * Validate checklist data
 * @param {Object} data - Checklist data to validate
 * @returns {Object} - { isValid: boolean, errors: string[] }
 */
const validateChecklist = (data) => {
  const errors = [];

  if (!data.filledBy || typeof data.filledBy !== 'string' || data.filledBy.trim() === '') {
    errors.push('filledBy is required and must be a non-empty string');
  }

  if (!data.type || !['open', 'close'].includes(data.type)) {
    errors.push('type is required and must be either "open" or "close"');
  }

  if (data.tasksCompleted && !Array.isArray(data.tasksCompleted)) {
    errors.push('tasksCompleted must be an array');
  }

  if (data.remarks && typeof data.remarks !== 'string') {
    errors.push('remarks must be a string');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Sanitize checklist data
 * @param {Object} data - Raw checklist data
 * @returns {Object} - Sanitized checklist data
 */
const sanitizeChecklist = (data) => {
  const sanitized = {
    filledBy: String(data.filledBy || '').trim(),
    type: data.type,
    tasksCompleted: [],
    remarks: data.remarks ? String(data.remarks).trim() : ''
  };

  // Sanitize tasks
  if (Array.isArray(data.tasksCompleted)) {
    sanitized.tasksCompleted = data.tasksCompleted
      .map(task => ({
        taskName: String(task.taskName || '').trim(),
        isDone: Boolean(task.isDone)
      }))
      .filter(task => task.taskName !== '');
  }

  return sanitized;
};

module.exports = {
  validateChecklist,
  sanitizeChecklist
};






