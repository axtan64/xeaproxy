const robloxMiddleware = {};

/**
 * Middleware that logs the Roblox API response data for debugging purposes.
 * @param {Object} req Express request object
 * @param {Object} res Express response object
 * @param {Function} next Express next middleware function
 */
robloxMiddleware.print = async (req, _, next) => {
    try {
        console.log("Roblox Response Data:", req.robloxData);
        next();
    } catch (err) {
        next(err);
    }
};

module.exports = robloxMiddleware;