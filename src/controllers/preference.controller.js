const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { preferenceService } = require('../services');

const createPreference = catchAsync(async (req, res) => {
    const userId = req.user.id;
    const preference = await preferenceService.createPreference({ user: userId, ...req.body });
    res.status(httpStatus.CREATED).send(preference);
});

module.exports = {
    createPreference,
};


