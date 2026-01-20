const ApiRouter = require('../../model/ApiRouter');
const { executeGet } = require('../../middleware/roblox-req');
const { isPaged } = require('../../middleware/roblox-res');
const { any } = require('../../util/functional');

const router = require('express').Router();
const friendsRouter = ApiRouter('https://friends.roblox.com/v1/users');

const getFollowing = (req, cursor = null) => executeGet(req, '/:userId/followings', { query: { targetUserId: req.params.targetUserId, limit: 100, cursor } });

const elemOfFollowing = (data, req) => any(elem => elem.id.toString() === req.params.targetUserId)(data);

/**
 * @openapi
 * /api/v1/users/{userId}/is-following/{targetUserId}:
 *   get:
 *     summary: Check if a user is following another user
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the user
 *       - in: path
 *         name: targetUserId
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the target user to check following status against
 *     responses:
 *       200:
 *         description: Following status
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InPageResponse'
 */
friendsRouter.get('/:userId/is-following/:targetUserId', isPaged(getFollowing, elemOfFollowing));

// Mount friendsRouter at /api/v1/users
router.use('/', friendsRouter);

module.exports = router;