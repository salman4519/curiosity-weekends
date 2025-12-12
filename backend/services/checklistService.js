const Checklist = require('../models/Checklist');
const { validateChecklist, sanitizeChecklist } = require('../utils/validators');

/**
 * Service layer for checklist operations
 * Handles business logic separate from controllers
 */

class ChecklistService {
  /**
   * Create a new checklist entry
   * @param {Object} data - Checklist data
   * @returns {Promise<Object>} - Created checklist
   * @throws {Error} - If validation fails or database operation fails
   */
  async createChecklist(data) {
    // Validate data
    const validation = validateChecklist(data);
    if (!validation.isValid) {
      const error = new Error('Validation failed');
      error.statusCode = 400;
      error.details = validation.errors;
      throw error;
    }

    // Sanitize data
    const sanitized = sanitizeChecklist(data);

    // Create and save checklist
    const checklist = new Checklist(sanitized);
    await checklist.save();

    return checklist;
  }

  /**
   * Get current lab status
   * @returns {Promise<Object>} - Lab status information
   */
  async getLabStatus() {
    const latestChecklist = await Checklist.findOne()
      .sort({ timestamp: -1 })
      .exec();

    if (!latestChecklist) {
      return {
        status: 'closed',
        lastUpdated: null,
        filledBy: null,
        message: 'No checklist entries found. Lab is closed by default.'
      };
    }

    return {
      status: latestChecklist.type === 'open' ? 'open' : 'closed',
      lastUpdated: latestChecklist.timestamp,
      filledBy: latestChecklist.filledBy,
      checklistId: latestChecklist._id
    };
  }

  /**
   * Get checklist history
   * @param {Object} options - Query options
   * @param {number} options.limit - Maximum number of results
   * @param {string} options.type - Filter by type ('open' or 'close')
   * @returns {Promise<Object>} - Checklist history with count
   */
  async getChecklistHistory(options = {}) {
    const { limit = 50, type } = options;

    // Build query
    const query = {};
    if (type && ['open', 'close'].includes(type)) {
      query.type = type;
    }

    // Fetch checklists
    const checklists = await Checklist.find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .exec();

    return {
      count: checklists.length,
      data: checklists
    };
  }

  /**
   * Get checklist by ID
   * @param {string} id - Checklist ID
   * @returns {Promise<Object>} - Checklist document
   * @throws {Error} - If checklist not found
   */
  async getChecklistById(id) {
    const checklist = await Checklist.findById(id).exec();
    
    if (!checklist) {
      const error = new Error('Checklist not found');
      error.statusCode = 404;
      throw error;
    }

    return checklist;
  }
}

module.exports = new ChecklistService();






