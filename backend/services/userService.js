const User = require('../models/User');

class UserService {
  normaliseString(value) {
    return value ? String(value).trim() : '';
  }

  normaliseSkills(skills) {
    if (!skills) return [];
    if (Array.isArray(skills)) {
      return skills.map(skill => this.normaliseString(skill)).filter(Boolean);
    }
    return String(skills)
      .split(',')
      .map(skill => this.normaliseString(skill))
      .filter(Boolean);
  }

  normaliseLinks(links = {}) {
    return {
      github: this.normaliseString(links.github || links.GitHub),
      linkedin: this.normaliseString(links.linkedin || links.LinkedIn),
      instagram: this.normaliseString(links.instagram),
      website: this.normaliseString(links.website || links.portfolio)
    };
  }

  async syncUser(payload = {}) {
    const googleId = this.normaliseString(payload.googleId || payload.uid);
    if (!googleId) {
      const error = new Error('googleId is required');
      error.statusCode = 400;
      throw error;
    }

    const update = {
      googleId,
      name: this.normaliseString(payload.name),
      email: this.normaliseString(payload.email),
      avatarUrl: this.normaliseString(payload.avatarUrl),
      role: this.normaliseString(payload.role),
      projectOrFocusArea: this.normaliseString(payload.projectOrFocusArea),
      bio: this.normaliseString(payload.bio),
      skills: this.normaliseSkills(payload.skills),
      links: this.normaliseLinks(payload.links || payload),
      lastSyncedAt: new Date()
    };

    if (!update.name) {
      const error = new Error('name is required');
      error.statusCode = 400;
      throw error;
    }

    const options = { new: true, upsert: true, setDefaultsOnInsert: true }; 
    return User.findOneAndUpdate({ googleId }, update, options).lean();
  }

  async getUserByGoogleId(googleId) {
    const id = this.normaliseString(googleId);
    if (!id) return null;
    return User.findOne({ googleId: id }).lean();
  }

  async getAllUsers(filter = {}) {
    const query = {};
    if (typeof filter.checkedIn !== 'undefined') {
      query.isCheckedIn = Boolean(filter.checkedIn);
    }
    return User.find(query).sort({ createdAt: -1 }).lean();
  }

  async setCheckInStatus(googleId, isCheckedIn) {
    const id = this.normaliseString(googleId);
    if (!id) return null;
    return User.findOneAndUpdate(
      { googleId: id },
      { isCheckedIn: Boolean(isCheckedIn), updatedAt: new Date() },
      { new: true }
    ).lean();
  }
}

module.exports = new UserService();
