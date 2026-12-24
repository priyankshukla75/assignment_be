import type { ValidatedPublicTarget } from '../audits/safe-website-fetcher.js';
export declare class PublicEgressProxy {
    private readonly pinnedTarget;
    private readonly sockets;
    private readonly allowedHosts;
    private server;
    constructor(allowedHosts: string[], pinnedTarget: ValidatedPublicTarget);
    start(): Promise<number>;
    stop(): Promise<void>;
    private forwardHttp;
    private forwardTunnel;
    private isAllowedHost;
    private resolvePublicAddress;
    private track;
    private rejectHttp;
    private rejectSocket;
}
