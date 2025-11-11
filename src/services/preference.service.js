const { preference } = require('../models');

/**
 * Create a user preference
 * @param {Object} body
 * @returns {Promise<Object>}
 */
const createPreference = async (body) => {
    return preference.create(body);
};

module.exports = {
    createPreference,
};


