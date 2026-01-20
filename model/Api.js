/**
 * An object which encapsulates API calls to some backend server
 */

const axios = require('axios');

const methods = [ "get", "post", "put", "patch", "delete" ];

const hasBody = (method) => [ "post", "put", "patch" ].includes(method);

class Route {
    constructor(client, url) {
        this.client = client;
        this.url = url;
        this._params = {};

        // For every HTTP method, create a function on this object
        for(const method of methods) {
            this[method] = async (body={}) => {
                console.log(`API Call: ${method.toUpperCase()} ${this.url}`);

                const config = { params: this._params };
                
                if(hasBody(method))
                    return await this.client[method](this.url, body, config);
                else
                    return await this.client[method](this.url, config);
            }
        }
    }

    query(paramObj) {
        this._params = paramObj
        return this;
    }
}

class Api {
    constructor(baseURL) {
        this.client = axios.create({ baseURL });
    }

    /**
     * Make a raw API request
     * Parameter is the axios request config, you can find it here: https://axios-http.com/docs/req_config
     * @param {Object} req Axios request config
     * @returns Axios response
     */
    client(req) {
        return this.client(req);
    }

    /**
     * Create a route object, representing a URL, which can be used to make requests to that URL (GET, POST, etc)
     * @param {String} url URL
     * @returns Route object (containing methods for HTTP verbs)
     */
    route(url) {
        return new Route(this.client, url);
    }

    /**
     * Set a header to be used in future requests
     * @param {String} name Name of the header
     * @param {*} value New value of the header
     */
    setHeader(name, value) {
        this.client.defaults.headers.common[name] = value;
    }

    /**
     * Set whether requests should include credentials (cookies, auth headers, etc)
     * @param {Boolean} value Whether to send requests with credentials
     */
    setWithCredentials(value) {
        this.client.defaults.withCredentials = value;
    }

    /**
     * Add a request interceptor that will be called just before a request is sent
     * Parameter is the axios request config, you can find it here: https://axios-http.com/docs/req_config
     * @param {Function} onFulfilled Function to call on successful request
     * @param {Function} onRejected Function to call on failure
     */
    addRequestInterceptor(onFulfilled, onRejected) {
        return this.client.interceptors.request.use(onFulfilled, onRejected);
    }

    addResponseInterceptor(onFulfilled, onRejected) {
       return this.client.interceptors.response.use(onFulfilled, onRejected);
    }

    get baseUrl() {
        return this.client.defaults.baseURL;
    }
}

module.exports = Api;