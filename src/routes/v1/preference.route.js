const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const preferenceValidation = require('../../validations/preference.validation');
const preferenceController = require('../../controllers/preference.controller');

const router = express.Router();

router.post('/', auth(), validate(preferenceValidation.createPreference), preferenceController.createPreference);

module.exports = router;

/**
 * @swagger
 * tags:
 *   name: Preferences
 *   description: User preferences
 */
/**
 * @swagger
 * /preferences:
 *   post:
 *     summary: Create user preferences
 *     description: Logged-in users can create/update their preferences.
 *     tags: [Preferences]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - languages
 *               - level
 *               - experience
 *             properties:
 *               languages:
 *                 type: array
 *                 items:
 *                   type: string
 *               level:
 *                 type: string
 *               experience:
 *                 type: integer
 *               companyName:
 *                 type: string
 *             example:
 *               languages: ["JavaScript", "Python"]
 *               level: "Senior"
 *               experience: 6
 *               companyName: "Optional Inc"
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Preference'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 */


