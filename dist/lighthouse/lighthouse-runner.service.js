var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var LighthouseRunnerService_1;
import { Injectable, Logger } from '@nestjs/common';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { loadEnvironment } from '../config/environment.js';
import { mapLighthouseReport, } from './utils/lighthouse-mapper.js';
import { PublicEgressProxy } from './public-egress-proxy.js';
const CATEGORIES = [
    'performance',
    'accessibility',
    'best-practices',
    'seo',
];
let LighthouseRunnerService = LighthouseRunnerService_1 = class LighthouseRunnerService {
    logger = new Logger(LighthouseRunnerService_1.name);
    environment = loadEnvironment();
    async analyze(target, device, progress) {
        const proxy = new PublicEgressProxy(this.environment.LIGHTHOUSE_ALLOWED_HOSTS, target);
        let chrome;
        let timedOut = false;
        let timeout;
        try {
            const proxyPort = await proxy.start();
            await progress(10);
            const deadline = new Promise((_resolve, reject) => {
                timeout = setTimeout(() => {
                    timedOut = true;
                    try {
                        chrome?.kill();
                    }
                    catch (error) {
                        this.logger.warn('Could not stop Chrome after Lighthouse timed out', error instanceof Error ? error.message : undefined);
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
        }
        finally {
            if (timeout)
                clearTimeout(timeout);
            if (chrome) {
                try {
                    chrome.kill();
                }
                catch (error) {
                    this.logger.warn('Could not cleanly stop Chrome after Lighthouse analysis', error instanceof Error ? error.message : undefined);
                }
            }
            await proxy.stop();
        }
    }
};
LighthouseRunnerService = LighthouseRunnerService_1 = __decorate([
    Injectable()
], LighthouseRunnerService);
export { LighthouseRunnerService };
//# sourceMappingURL=lighthouse-runner.service.js.map