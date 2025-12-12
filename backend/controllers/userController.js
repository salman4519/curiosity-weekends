const userService = require('../services/userService');

const syncUserProfile = async (req, res, next) => {
  try {
    const user = await userService.syncUser(req.body);
    res.status(200).json({
      success: true,
      message: 'User profile synced successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const { checkedIn } = req.query;
    const filter = {};
    if (typeof checkedIn !== 'undefined') {
      filter.checkedIn = checkedIn === 'true' || checkedIn === '1';
    }
    const users = await userService.getAllUsers(filter);
    res.json({
      success: true,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  syncUserProfile,
  getUsers
};
