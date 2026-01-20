/**
 * Given a request object and URI string, such as /:userId/is-following/:targetUserId,
 * replaces the parameters in the URI with values from req.params.
 * @param {Object} req Express request object
 * @param {String} uri URI string with parameters
 * @returns URI string with parameters replaced by values from req.params
 */
const parseUri = (req, uri) => {
    let parsedUri = uri;

    for (const [key, value] of Object.entries(req.params || {})) 
        parsedUri = parsedUri.replace(`:${key}`, encodeURIComponent(value));

    return parsedUri;
}

module.exports = parseUri;