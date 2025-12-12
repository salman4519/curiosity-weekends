const liveActivityService = require('../services/liveActivityService');

const createLiveActivity = async (req, res, next) => {
  try {
    const activity = await liveActivityService.createLiveActivity(req.body);
    res.status(201).json({
      success: true,
      message: 'Live activity entry created successfully',
      data: activity
    });
  } catch (error) {
    next(error);
  }
};

const getActiveLiveActivities = async (req, res, next) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 12;
    const activities = await liveActivityService.getActiveLiveActivities(limit);
    res.json({
      success: true,
      count: activities.length,
      data: activities
    });
  } catch (error) {
    next(error);
  }
};

const getLiveActivityFeed = async (req, res, next) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 20;
    const activities = await liveActivityService.getLiveActivityFeed(limit);
    res.json({
      success: true,
      count: activities.length,
      data: activities
    });
  } catch (error) {
    next(error);
  }
};

const getLiveActivityStats = async (req, res, next) => {
  try {
    const stats = await liveActivityService.getLiveActivityStats();
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createLiveActivity,
  getActiveLiveActivities,
  getLiveActivityFeed,
  getLiveActivityStats
};
