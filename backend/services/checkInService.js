const CheckIn = require('../models/CheckIn');
const userService = require('./userService');

class CheckInService {
  async createCheckIn(data) {
    if (!data || !data.name || !data.position || !data.workingOn) {
      const error = new Error('name, position, and workingOn are required');
      error.statusCode = 400;
      throw error;
    }

    const action = typeof data.action === 'string' ? data.action.toLowerCase() : 'checkin';
    const isCheckout = action === 'checkout';

    const checkIn = new CheckIn({
      name: String(data.name).trim(),
      position: String(data.position).trim(),
      workingOn: String(data.workingOn).trim()
    });

    await checkIn.save();

    if (data.googleId) {
      const googleId = String(data.googleId).trim();
      let updatedUser = await userService.setCheckInStatus(googleId, !isCheckout);

      if (!updatedUser && data.name) {
        await userService.syncUser({
          googleId,
          name: data.name,
          email: data.email || '',
          avatarUrl: data.avatarUrl || '',
          role: data.position || data.role || '',
          projectOrFocusArea: data.workingOn || ''
        });
        updatedUser = await userService.setCheckInStatus(googleId, !isCheckout);
      }

      if (updatedUser && typeof data.action === 'string') {
        // Intentionally ignore result; status already updated
      }
    }

    return checkIn;
  }

  async getRecentCheckIns(limit = 20) {
    const parsedLimit = parseInt(limit, 10) || 20;
    return CheckIn.find()
      .sort({ checkInTime: -1 })
      .limit(parsedLimit)
      .exec();
  }
}

module.exports = new CheckInService();
