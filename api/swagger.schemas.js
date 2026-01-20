/**
 * @openapi
 * components:
 *   schemas:
 *     Game:
 *       type: object
 *       required:
 *         - universeId
 *       properties:
 *         universeId:
 *           type: integer
 *           example: 1980907914
 *           description: The unique identifier for the game.
 * 
 *     User:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *          type: integer
 *          example: 123456
 *          description: The unique identifier for the user.
 * 
 *     InPageResponse:
 *       type: object
 *       properties:
 *         result:
 *           type: boolean
 *           description: Whether the page contained the target item.
 *           example: true
 * 
 *     GameVote:
 *       type: object
 *       properties:
 *         upVotes:
 *           type: integer
 *           description: Number of upvotes for the game.
 *           example: 1500
 *         downVotes:
 *           type: integer
 *           description: Number of downvotes for the game.
 *           example: 300
 */