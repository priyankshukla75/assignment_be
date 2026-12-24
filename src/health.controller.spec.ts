import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  it('reports the API as available with a timestamp', () => {
    const result = new HealthController().check();
    expect(result.status).toBe('ok');
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
  });
});
