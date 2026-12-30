import 'dotenv/config';
import express, {type Request, type Response, type NextFunction} from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_SERVICES = new Set([
  'Shopify Store Development',
  'Website Auditing',
  'E-commerce SEO',
  'Paid Advertising & Campaign Management',
  'Store Optimization & Rebuilding',
  'E-commerce Sales Growth',
  'Free E-commerce Consultation',
]);

interface InquiryRecord {
  referenceId: string;
  fullName: string;
  email: string;
  websiteUrl: string;
  service: string;
  message: string;
  receivedAt: string;
}

const recentInquiries: InquiryRecord[] = [];
const MAX_STORED_INQUIRIES = 200;

const rateLimitBuckets = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitBuckets.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitBuckets.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitBuckets.set(clientKey, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function normalizeOptionalUrl(raw: string): {valid: boolean; value: string} {
  if (!raw) return {valid: true, value: ''};
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return {valid: false, value: ''};
    }
    return {valid: true, value: parsed.toString()};
  } catch {
    return {valid: false, value: ''};
  }
}

async function createServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({limit: '32kb'}));

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please wait a few minutes and try again.',
      });
      return;
    }

    const fullName = sanitizeText(req.body?.fullName, 120);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const rawWebsite = sanitizeText(req.body?.websiteUrl, 300);
    const service = sanitizeText(req.body?.service, 100);
    const message = sanitizeText(req.body?.message, 2500);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    const urlCheck = normalizeOptionalUrl(rawWebsite);
    if (!urlCheck.valid) {
      fieldErrors.websiteUrl = 'Please enter a valid http(s) store URL or leave blank.';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = 'Please choose a service from the list.';
    }
    if (message.length < 10) {
      fieldErrors.message = 'Please share a brief overview of your store or goals (at least 10 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `DF-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const record: InquiryRecord = {
      referenceId,
      fullName,
      email,
      websiteUrl: urlCheck.value,
      service,
      message,
      receivedAt,
    };

    recentInquiries.unshift(record);
    if (recentInquiries.length > MAX_STORED_INQUIRIES) {
      recentInquiries.length = MAX_STORED_INQUIRIES;
    }

    console.info(
      `[contact] Inquiry recorded: ref=${referenceId} service="${service}"`
    );

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      service,
      message: 'Your inquiry has been received. You can also continue the conversation instantly on WhatsApp.',
    });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    if ('type' in err && (err as {type?: string}).type === 'entity.parse.failed') {
      res.status(400).json({ok: false, error: 'Invalid request body.'});
      return;
    }
    console.error('[server] Unexpected error:', err.message);
    res.status(500).json({ok: false, error: 'Something went wrong. Please try again.'});
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ok: false, error: 'Endpoint not found.'});
          return;
        }
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.info(`Portfolio server listening on http://0.0.0.0:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
