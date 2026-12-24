export declare function redisConnectionOptions(redisUrl: string): {
    maxRetriesPerRequest: null;
    tls?: {} | undefined;
    db?: number | undefined;
    password?: string | undefined;
    username?: string | undefined;
    host: string;
    port: number;
};
