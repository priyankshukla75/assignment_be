export declare class LighthouseHistoryDto {
    page: number;
    limit: number;
    url?: string;
    device?: 'mobile' | 'desktop';
    status?: 'pending' | 'processing' | 'completed' | 'failed';
    sort: 'asc' | 'desc';
}
