import type { ValidatedPublicTarget } from '../audits/safe-website-fetcher.js';
import { type MappedLighthouseReport } from './utils/lighthouse-mapper.js';
export type LighthouseDeviceName = 'mobile' | 'desktop';
export type LighthouseProgress = (value: number) => void | Promise<void>;
export declare class LighthouseRunnerService {
    private readonly logger;
    private readonly environment;
    analyze(target: ValidatedPublicTarget, device: LighthouseDeviceName, progress: LighthouseProgress): Promise<MappedLighthouseReport>;
}
