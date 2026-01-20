module.exports = async function* paginate(makeRequest, req) {
    let cursor = null;

    do {
        const res = await makeRequest(req, cursor);
        cursor = res.nextPageCursor || null;
        yield res;
    } while (cursor);
}