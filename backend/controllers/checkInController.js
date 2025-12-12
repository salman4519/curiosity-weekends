const checkInService = require('../services/checkInService');

const createCheckIn = async (req, res, next) => {
  try {
    const checkIn = await checkInService.createCheckIn(req.body);
    res.status(201).json({
      success: true,
      message: 'Check-in recorded successfully',
      data: checkIn
    });
  } catch (error) {
    next(error);
  }
};

const getCheckIns = async (req, res, next) => {
  try {
    const { limit } = req.query;
    const checkIns = await checkInService.getRecentCheckIns(limit);
    res.json({
      success: true,
      count: checkIns.length,
      data: checkIns
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCheckIn,
  getCheckIns
};
