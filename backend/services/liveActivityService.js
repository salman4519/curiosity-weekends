const LiveActivity = require('../models/LiveActivity');

class LiveActivityService {
  validate(data) {
    const errors = [];

    if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
      errors.push('Name is required');
    }

    if (data.status && !['active', 'away', 'offline'].includes(data.status)) {
      errors.push('Status must be active, away, or offline');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  sanitize(data) {
    return {
      name: String(data.name || '').trim(),
      role: String(data.role || '').trim(),
      project: String(data.project || '').trim(),
      activityType: String(data.activityType || '').trim(),
      status: data.status || 'active',
      activeDuration: String(data.activeDuration || '').trim(),
      notes: String(data.notes || '').trim()
    };
  }

  async createLiveActivity(data) {
    const validation = this.validate(data);
    if (!validation.isValid) {
      const error = new Error('Validation failed');
      error.statusCode = 400;
      error.details = validation.errors;
      throw error;
    }

    const sanitized = this.sanitize(data);
    if (sanitized.name) {
      const normalizedName = sanitized.name.trim();
      if (normalizedName) {
        if (sanitized.status === 'active') {
          await LiveActivity.updateMany({ name: normalizedName, status: 'active' }, { status: 'offline' });
        } else {
          await LiveActivity.updateMany({ name: normalizedName, status: 'active' }, { status: sanitized.status });
        }
      }
    }
    const activity = new LiveActivity(sanitized);
    await activity.save();

    return activity;
  }

  async getActiveLiveActivities(limit = 12) {
    const activities = await LiveActivity.find({ status: 'active' })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return activities;
  }

  async getLiveActivityFeed(limit = 20) {
    const activities = await LiveActivity.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return activities;
  }

  async getLiveActivityStats() {
    const [activeCount, totalEntries, latestEntry] = await Promise.all([
      LiveActivity.countDocuments({ status: 'active' }),
      LiveActivity.countDocuments(),
      LiveActivity.findOne().sort({ createdAt: -1 }).lean()
    ]);

    const projects = await LiveActivity.aggregate([
      {
        $group: {
          _id: '$project'
        }
      }
    ]);

    const projectCount = projects.filter(p => p._id && p._id.trim() !== '').length;

    return {
      activeCount,
      totalEntries,
      projectCount,
      lastUpdate: latestEntry ? latestEntry.createdAt : null,
      lastUpdatedBy: latestEntry ? latestEntry.name : null
    };
  }
}

module.exports = new LiveActivityService();
