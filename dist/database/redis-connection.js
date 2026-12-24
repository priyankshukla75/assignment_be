export function redisConnectionOptions(redisUrl) {
    const url = new URL(redisUrl);
    if (!['redis:', 'rediss:'].includes(url.protocol)) {
        throw new Error('REDIS_URL must use redis:// or rediss://');
    }
    const database = url.pathname.length > 1 ? Number(url.pathname.slice(1)) : 0;
    if (!Number.isInteger(database) || database < 0) {
        throw new Error('REDIS_URL contains an invalid database number');
    }
    return {
        host: url.hostname,
        port: Number(url.port || 6379),
        ...(url.username ? { username: decodeURIComponent(url.username) } : {}),
        ...(url.password ? { password: decodeURIComponent(url.password) } : {}),
        ...(database > 0 ? { db: database } : {}),
        ...(url.protocol === 'rediss:' ? { tls: {} } : {}),
        maxRetriesPerRequest: null,
    };
}
//# sourceMappingURL=redis-connection.js.map