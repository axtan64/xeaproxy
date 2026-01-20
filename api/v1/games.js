const ApiRouter = require('../../model/ApiRouter');
const { get: robloxGet } = require('../../middleware/roblox-req');
const { respond, head } = require('../../middleware/roblox-res');

const gameRouter = ApiRouter('https://games.roblox.com/v1/games');

const getVoteQuery = ({ universeId }) => ({ universeIds: universeId });

/**
 * @openapi
 * /api/v1/games/votes:
 *   get:
 *     summary: Get vote data for a Roblox universe
 *     tags:
 *       - Games
 *     parameters:
 *       - in: query
 *         name: universeId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Roblox universe ID
 *     responses:
 *       200:
 *         description: Vote data for the universe
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GameVote'
 */
gameRouter.get('/votes', robloxGet('/votes').query(getVoteQuery), respond(head));

module.exports = gameRouter;
