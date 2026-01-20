const parseUri = require('../util/parseUri');
const paginate = require('../util/paginate');

const robloxReq = {};

const executeRobloxRequest = async (req, method, uri, query, body) => {
    const { api } = req;

    const parsedUri = parseUri(req, uri);

    let route = api.route(parsedUri).query(query);

    console.log(`Executing Roblox API ${method.toUpperCase()} request to ${req.baseUrl + parsedUri} with params:`, query, 'and body:', body);

    const res = body 
        ? await route[method](body) 
        : await route[method]();

    return res.data;
};

/**
 * Middleware factory for handling Roblox API requests
 * @param {String} method HTTP method (get, post, put, patch, delete)
 * @param {String} uri API endpoint URI
 * @returns Express middleware function
 */
const robloxRequest = (method, uri) => {
    let querySource = null;
    let bodySource = null;

    const getQuery = (req) => typeof querySource === 'function' ? querySource(req.query) : querySource || {};
    const getBody = (req) => typeof bodySource === 'function' ? bodySource(req) : bodySource;

    const middleware = async (req, _, next) => {
        try {
            const query = getQuery(req);
            const body = getBody(req);

            const res = await executeRobloxRequest(req, method, uri, query, body);

            req.robloxData = res.data;

            next();
        } catch (err) {
            next(err);
        }
    };

    middleware.query = (fnOrObj) => {
        querySource = fnOrObj;
        return middleware;
    };

    middleware.body = (fnOrObj) => {
        bodySource = fnOrObj;
        return middleware;
    };

    return middleware;
};


/**
 * Middleware for handling GET requests to Roblox API endpoints
 * @param {String} uri API endpoint URI 
 * @returns A promise resolving to the API response data
 */
robloxReq.get = (uri) => robloxRequest('get', uri);
robloxReq.executeGet = (req, uri, { query }) => executeRobloxRequest(req, 'get', uri, query);

/**
 * Middleware for handling POST requests to Roblox API endpoints
 * @param {String} uri API endpoint URI 
 * @returns A promise resolving to the API response data
 */
robloxReq.post = (uri) => robloxRequest('post', uri);
robloxReq.executePost = (req, uri, { query, body }) => executeRobloxRequest(req, 'post', uri, query, body);

/**
 * Middleware for handling PUT requests to Roblox API endpoints
 * @param {String} uri API endpoint URI 
 * @returns A promise resolving to the API response data
 */
robloxReq.put = (uri) => robloxRequest('put', uri);
robloxReq.executePut = (req, uri, { query, body }) => executeRobloxRequest(req, 'put', uri, query, body);

/**
 * Middleware for handling PATCH requests to Roblox API endpoints
 * @param {String} uri API endpoint URI 
 * @returns A promise resolving to the API response data
 */
robloxReq.patch = (uri) => robloxRequest('patch', uri);
robloxReq.executePatch = (req, uri, { query, body }) => executeRobloxRequest(req, 'patch', uri, query, body);

/**
 * Middleware for handling DELETE requests to Roblox API endpoints
 * @param {String} uri API endpoint URI 
 * @returns A promise resolving to the API response data
 */
robloxReq.delete = (uri) => robloxRequest('delete', uri);
robloxReq.executeDelete = (req, uri, { query }) => executeRobloxRequest(req, 'delete', uri, query);

/**
 * Middleware for handling paged requests to Roblox API endpoints. Repeats requests until all pages are retrieved.
 * @param {Function} makeRequest Function that makes the request, accepting (req, cursor) and returning a promise resolving to the API response data
 * @returns A promise resolving to the combined API response data from all pages
 */
robloxReq.usePaged = (makeRequest) => async (req, _, next) => {
    try {
        const results = [];
        const paginator = paginate(makeRequest, req);

        for await (const page of paginator)
            results.push(...page.data);

        req.robloxData = results;

        next();
    } catch (err) {
        next(err);
    }
};

module.exports = robloxReq;