import type { IncomingMessage } from 'node:http';
export declare function isPublicIpAddress(address: string): boolean;
export type WebsiteResponse = {
    finalUrl: string;
    statusCode: number;
    headers: IncomingMessage['headers'];
    body: string;
    responseTimeMs: number;
    htmlBytes: number;
};
export type ValidatedPublicTarget = {
    url: URL;
    address: string;
    family: number;
};
export declare class SafeWebsiteFetcher {
    validatePublicTarget(input: string): Promise<ValidatedPublicTarget>;
    fetchHomepage(input: string): Promise<WebsiteResponse>;
    private parseHttpUrl;
    private resolvePublicAddress;
    private request;
    private asWebsiteResponse;
}
