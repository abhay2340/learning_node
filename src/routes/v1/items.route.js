const express = require('express');
const validate = require('../../middlewares/validate');
const itemController = require('../../controllers/item.controller');
const auth = require('../../middlewares/auth');
const { itemValidation } = require('../../validations');

const router = express.Router();

router
    .post('/', auth(), validate(itemValidation.createItem), itemController.createItem)
    .get('/', auth(), itemController.getItemsByUserId);

/**
 * @swagger
 * tags:
 *   name: Items
 *   description: Item management
 */

/**
 * @swagger
 * /items:
 *   post:
 *     summary: Create an item
 *     description: Logged-in users can create items.
 *     tags: [Items]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - price
 *               - image
 *               - category
 *             properties:
 *               name:
 *                 type: string
 *                 description: Item name
 *               description:
 *                 type: string
 *                 description: Item description
 *               price:
 *                 type: integer
 *                 description: Item price
 *               image:
 *                 type: string
 *                 description: Item image URL
 *               category:
 *                 type: string
 *                 description: Item category
 *               subCategory:
 *                 type: string
 *                 description: Item subcategory (optional)
 *               isActive:
 *                 type: boolean
 *                 description: Whether the item is active (optional, defaults to true)
 *             example:
 *               name: "Sample Item"
 *               description: "This is a sample item description"
 *               price: 9999
 *               image: "https://example.com/image.jpg"
 *               category: "Electronics"
 *               subCategory: "Phones"
 *               isActive: true
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "400":
 *         description: Bad Request
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /items:
 *   get:
 *     summary: Get my items
 *     description: Logged-in users can get their own items. User ID is automatically extracted from the access token.
 *     tags: [Items]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Item'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 */

module.exports = router;