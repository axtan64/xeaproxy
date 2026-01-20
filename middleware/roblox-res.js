const { head } = require('../util/functional');
const paginate = require('../util/paginate');

const robloxRes = {};

/**
 * Middleware to process robloxData through a pipeline of functions before sending the response
 * @param  {...Function} fs Functions to process robloxData
 * @returns Express middleware function
 */
robloxRes.respond = (...fs) => async (req, res, next) => {
    try {
        let data = req.robloxData;

        for(const f of fs) 
            data = await f(data, req, res);

        res.json(data);
    } catch (err) {
        next(err);
    }
}

/**
 * Middleware to determine whether a paged Roblox request matches a success condition
 * @param {Function} makeRequest Function that makes the request, accepting (req, cursor) and returning a promise resolving to the API response data
 * @param {Function} [predicate] Success indicator function that takes the accumulated results and returns a boolean indicating whether to stop paging
 * @returns Express middleware function
 */
robloxRes.isPaged = (makeRequest, predicate) => async (req, res, next) => {
    try {
        const results = [];
        const paginator = paginate(makeRequest, req);
        let result = false;

        for await (const page of paginator) {
            results.push(...page.data);

            if (predicate && predicate(results, req)) {
                result = true;
                break;
            };
        }

        res.json({ result });
    } catch (err) {
        next(err);
    }
}

robloxRes.head = head;

module.exports = robloxRes;