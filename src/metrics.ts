import {
  collectDefaultMetrics,
  Counter,
  Histogram,
  register,
} from 'prom-client';
import type { Express, NextFunction, Request, Response } from 'express';

collectDefaultMetrics();

const requests = new Counter({
  name: 'http_requests_total',
  help: 'Requests served, by method, route and status code.',
  labelNames: ['method', 'route', 'code'],
});

const duration = new Histogram({
  name: 'http_request_duration_seconds',
  help: 'Time to answer a request, in seconds.',
  labelNames: ['method', 'route'],
});

export function addMetrics(app: Express): void {
  app.use((req: Request, res: Response, next: NextFunction) => {
    const stop = duration.startTimer();
    res.on('finish', () => {
      const matched = req.route as { path?: string } | undefined;
      const route =
        matched && typeof matched.path === 'string'
          ? req.baseUrl + matched.path
          : 'unmatched';
      const seconds = stop({ method: req.method, route });
      requests.inc({
        method: req.method,
        route,
        code: String(res.statusCode),
      });
      console.log(
        JSON.stringify({
          level: 'info',
          msg: 'request',
          method: req.method,
          route,
          status: res.statusCode,
          duration_s: Number(seconds.toFixed(4)),
        }),
      );
    });
    next();
  });

  app.get('/metrics', async (_req: Request, res: Response) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  });
}
