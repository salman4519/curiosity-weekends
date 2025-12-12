const express = require('express');
const router = express.Router();
const { syncUserProfile, getUsers } = require('../controllers/userController');

router.get('/', getUsers);
router.post('/sync', syncUserProfile);

module.exports = router;
