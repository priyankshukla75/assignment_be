import { Injectable, Logger } from '@nestjs/common';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { loadEnvironment } from '../config/environment.js';
import type { ValidatedPublicTarget } from '../audits/safe-website-fetcher.js';
import {
  mapLighthouseReport,
  type MappedLighthouseReport,
} from './utils/lighthouse-mapper.js';
import { PublicEgressProxy } from './public-egress-proxy.js';

export type LighthouseDeviceName = 'mobile' | 'desktop';
export type LighthouseProgress = (value: number) => void | Promise<void>;

const CATEGORIES = [
  'performance',
  'accessibility',
  'best-practices',
  'seo',
];

@Injectable()
export class LighthouseRunnerService {
  private readonly logger = new Logger(LighthouseRunnerService.name);
  private readonly environment = loadEnvironment();

  async analyze(
    target: ValidatedPublicTarget,
    device: LighthouseDeviceName,
    progress: LighthouseProgress,
  ): Promise<MappedLighthouseReport> {
    const proxy = new PublicEgressProxy(
      this.environment.LIGHTHOUSE_ALLOWED_HOSTS,
      target,
    );
    let chrome: Awaited<ReturnType<typeof launch>> | undefined;
    let timedOut = false;
    let timeout: NodeJS.Timeout | undefined;

    try {
      const proxyPort = await proxy.start();
      await progress(10);
      const deadline = new Promise<never>((_resolve, reject) => {
        timeout = setTimeout(() => {
          timedOut = true;
          try {
            chrome?.kill();
          } catch (error) {
            this.logger.warn(
              'Could not stop Chrome after Lighthouse timed out',
              error instanceof Error ? error.message : undefined,
            );
          }
          reject(new Error('Lighthouse analysis timed out'));
        }, this.environment.LIGHTHOUSE_TIMEOUT);
      });
      const launchPromise = launch({
        ...(this.environment.CHROME_PATH
          ? { chromePath: this.environment.CHROME_PATH }
          : {}),
        chromeFlags: [
          '--headless=new',
          '--disable-background-networking',
          '--disable-component-update',
          '--disable-default-apps',
          '--disable-quic',
          '--disable-webrtc',
          '--no-first-run',
          '--no-default-browser-check',
          `--proxy-server=http://127.0.0.1:${proxyPort}`,
          '--proxy-bypass-list=<-loopback>',
          '--host-resolver-rules=MAP * ~NOTFOUND',
        ],
        logLevel: 'error',
      }).then((launchedChrome) => {
        chrome = launchedChrome;
        if (timedOut) {
          launchedChrome.kill();
          throw new Error('Lighthouse analysis timed out');
        }
        return launchedChrome;
      });
      chrome = await Promise.race([launchPromise, deadline]);
      await progress(20);

      const run = lighthouse(target.url.toString(), {
        port: chrome.port,
        output: 'json',
        logLevel: 'error',
        onlyCategories: CATEGORIES,
        formFactor: device,
        throttlingMethod: 'simulate',
      });
      const result = await Promise.race([run, deadline]);
      if (!result?.lhr) {
        throw new Error('Lighthouse returned no report');
      }
      await progress(90);
      return mapLighthouseReport(result.lhr);
    } finally {
      if (timeout) clearTimeout(timeout);
      if (chrome) {
        try {
          chrome.kill();
        } catch (error) {
          this.logger.warn(
            'Could not cleanly stop Chrome after Lighthouse analysis',
            error instanceof Error ? error.message : undefined,
          );
        }
      }
      await proxy.stop();
    }
  }
}
