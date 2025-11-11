const Joi = require('joi');

const createItem = {
    body: Joi.object().keys({
        name: Joi.string().required(),
        description: Joi.string().required(),
        price: Joi.number().integer().positive().required(),
        image: Joi.string().required(),
        category: Joi.string().required(),
        subCategory: Joi.string().optional(),
        isActive: Joi.boolean().optional(),
    }),
};

module.exports = {
    createItem,
};


