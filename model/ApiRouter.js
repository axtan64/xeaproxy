const { Router } = require('express');
const Api = require('./Api');

/**
 * Middleware to attach an Api instance to each request
 * @param {String} baseUrl Base URL for the Api instance
 * @returns Express middleware router
 */
const ApiRouter = (baseUrl) => {
    const router = Router();

    router.use((req, _, next) => {
        req.api = new Api(baseUrl);
        
        next();
    });

    return router;
}

module.exports = ApiRouter;