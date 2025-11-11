const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { itemService } = require('../services');

const createItem = catchAsync(async (req, res) => {
    const userId = req.user.id;
    const item = await itemService.createItem({ user: userId, ...req.body });
    res.status(httpStatus.CREATED).send(item);
});


const getItemsByUserId=catchAsync(async (req, res) => {
    const userId = req.user.id;
    const items=await itemService.getItemsByUserId({ user: userId });
    res.send(items);
});
module.exports = {
    createItem,
    getItemsByUserId,
};


