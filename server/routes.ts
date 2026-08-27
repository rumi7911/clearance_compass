import express, { Request, Response } from 'express';
import { VERIFIED_SAMPLE_ANALYSIS } from '../src/data/seedData';
import { preclearedRegistry } from './precleared';
import { runClearancePipeline } from './orchestrator';

export const apiRouter = express.Router();

// Simple in-memory rate limiting counter
const requestTimestamps: number[] = [];
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 30;

function rateLimitGuard(req: Request, res: Response, next: express.NextFunction) {
  const now = Date.now();
  // Clean old timestamps
  while (requestTimestamps.length > 0 && requestTimestamps[0] < now - RATE_LIMIT_WINDOW_MS) {
    requestTimestamps.shift();
  }

  if (requestTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    res.status(429).json({
      error: 'Rate limit exceeded. Please wait a moment before launching new clearance audits.'
    });
    return;
  }

  requestTimestamps.push(now);
  next();
}

apiRouter.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Clearance Compass Triage Agent',
    referenceDate: new Date().toISOString().split('T')[0],
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY)
  });
});

/**
 * Instant Verified Sample Analysis
 */
apiRouter.get('/sample', (req: Request, res: Response) => {
  res.json(VERIFIED_SAMPLE_ANALYSIS);
});

/**
 * Precleared Rights Registry
 */
apiRouter.get('/precleared', (req: Request, res: Response) => {
  res.json({
    records: preclearedRegistry.getAll(),
    total: preclearedRegistry.getAll().length
  });
});

apiRouter.post('/precleared', (req: Request, res: Response) => {
  try {
    const { key, name, category, aliases, licenseRef, holder, agreementType, signedDate, territory, media, note } = req.body;
    if (!key || !name || !licenseRef) {
      res.status(400).json({ error: 'Key, name, and licenseRef are required fields.' });
      return;
    }

    const created = preclearedRegistry.add({
      key,
      name,
      category: category || 'brand_trademark',
      aliases: Array.isArray(aliases) ? aliases : [key],
      status: 'cleared',
      licenseRef,
      holder: holder || 'Unspecified Rights Holder',
      agreementType: agreementType || 'Direct License Agreement',
      signedDate: signedDate || new Date().toISOString().split('T')[0],
      territory: territory || 'Worldwide',
      media: media || 'All Media',
      note: note || 'Registered via Clearance Compass dashboard.'
    });

    res.status(201).json({ success: true, record: created });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to register precleared record.' });
  }
});

/**
 * Standard JSON Analysis Endpoint
 */
apiRouter.post('/analyze', rateLimitGuard, async (req: Request, res: Response) => {
  try {
    const { script, title } = req.body;
    if (!script || typeof script !== 'string' || script.trim().length === 0) {
      res.status(400).json({ error: 'Screenplay script text is required.' });
      return;
    }

    const scriptTitle = typeof title === 'string' && title.trim() ? title.trim() : 'Screenplay Draft';
    const result = await runClearancePipeline(script, scriptTitle);

    res.json(result);
  } catch (error: any) {
    console.error('Pipeline error:', error);
    res.status(500).json({ error: 'Analysis failed. Please try again with a shorter screenplay excerpt.' });
  }
});

/**
 * SSE Streaming Analysis Endpoint
 */
apiRouter.post('/analyze/stream', rateLimitGuard, async (req: Request, res: Response) => {
  const { script, title } = req.body;
  if (!script || typeof script !== 'string' || script.trim().length === 0) {
    res.status(400).json({ error: 'Screenplay script text is required.' });
    return;
  }

  // Set SSE headers
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no'
  });

  const sendEvent = (event: any) => {
    res.write(`data: ${JSON.stringify(event)}\n\n`);
  };

  try {
    const scriptTitle = typeof title === 'string' && title.trim() ? title.trim() : 'Screenplay Submission';
    await runClearancePipeline(script, scriptTitle, {
      onProgress: (event) => {
        sendEvent(event);
      }
    });
    res.end();
  } catch (error: any) {
    console.error('SSE pipeline error:', error);
    sendEvent({
      type: 'error',
      message: 'Analysis encountered an unrecoverable error.'
    });
    res.end();
  }
});
