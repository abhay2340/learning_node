const Joi = require('joi');

const createPreference = {
    body: Joi.object().keys({
        languages: Joi.array().items(Joi.string()).min(1).required(),
        level: Joi.string().required(),
        experience: Joi.number().integer().min(0).required(),
        companyName: Joi.string().optional(),
    }),
};

module.exports = {
    createPreference,
};


