const { item } = require('../models');

/**
 * Create a user preference
 * @param {Object} body
 * @returns {Promise<Object>}
 */
const createItem = async (body) => {
    return item.create(body);
};

const getItemsByUserId=async ({ user }) => {
    return item.findAll({ where: { user } });
};

module.exports = {
    createItem,
    getItemsByUserId,
};


