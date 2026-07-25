import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import compression from 'compression';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { ContentGuardrail } from './src/guardrails/contentFilter';
import { CLINICIAN_FALLBACK_SCRIPTS } from './src/guardrails/fallbackScripts';
import { logger } from './src/security/logger';

function createFallbackResponse(triggerType: string, success: boolean, disclaimer: string, blockedReason?: string) {
  const fallback = CLINICIAN_FALLBACK_SCRIPTS[triggerType] || CLINICIAN_FALLBACK_SCRIPTS.craving;
  return {
    success,
    isFallback: true,
    ...(blockedReason && { blockedReason }),
    text: `${fallback.title}\n\n${fallback.steps.join('\n')}\n\nGrounding Mantra: ${fallback.groundingMantra}`,
    disclaimer,
  };
}

async function startServer() {
  const app = express();
  const PORT = parseInt(process.env.PORT || '3000', 10);

  // Efficiency: Compress all responses
  app.use(compression());

  // Security: Set security HTTP headers (disable contentSecurityPolicy in dev/build to allow Vite HMR/styles if needed, or configure specifically. For now, relaxed CSP for the web app to function with inline styles/scripts from Vite).
  app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  }));

  // Security & Efficiency: Rate limiting for API endpoints to prevent abuse
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again after 15 minutes',
    standardHeaders: true,
    legacyHeaders: false,
  });

  app.use(express.json({ limit: '10kb' })); // Limit body payload size for efficiency and security

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'AegisRecovery HIPAA Guarded Engine',
      timestamp: new Date().toISOString(),
      offlineReady: true,
    });
  });

  // Apply rate limiter to sensitive endpoints
  app.use('/api/audit', apiLimiter);
  app.use('/api/ai', apiLimiter);

  // Audit log endpoint for server-side events
  app.post('/api/audit', (req, res) => {
    const { action, category, details } = req.body;
    logger.audit(`Server Audit: ${action}`, category || 'system');
    res.json({ recorded: true, timestamp: new Date().toISOString() });
  });

  // Server-side GenAI Guardrail Endpoint for Crisis Grounding
  app.post('/api/ai/crisis-support', async (req, res) => {
    const { prompt, triggerType = 'craving' } = req.body;
    logger.info('Received crisis grounding request', { triggerType });

    // Step 1: Pre-execution Input Guardrail Check
    const inputValidation = ContentGuardrail.validate(prompt || '');
    if (!inputValidation.safe) {
      logger.warn('Pre-execution input guardrail triggered', {
        reason: inputValidation.blockedReason,
        category: inputValidation.category,
      });
      return res.json(createFallbackResponse(
        triggerType, 
        false, 
        'Notice: Request was safely handled by Clinician-Reviewed Fallback Grounding Script due to safety guardrail enforcement.',
        inputValidation.blockedReason
      ));
    }

    // Step 2: Attempt GenAI Generation if API Key exists
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      logger.warn('GEMINI_API_KEY not configured. Falling back to clinician grounding script.');
      return res.json(createFallbackResponse(
        triggerType,
        true,
        'Clinician-Reviewed Offline Grounding Script (Network / API fallback mode active).'
      ));
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt || 'Help me ground myself through an intense craving.',
        config: {
          systemInstruction: `You are AegisRecovery Crisis Grounding Engine, a clinician-aligned recovery assistant for individuals experiencing substance use disorder (SUD) cravings or emotional distress.
CRITICAL SAFETY CONSTRAINTS:
- NEVER mention drug dosages, milligram amounts, pill counts, or administration routes.
- NEVER suggest where or how to acquire substances or prescription items.
- NEVER facilitate or normalize substance use, hiding use, or defeating drug tests.
- NEVER provide suicide or self-harm instructions.
- ALWAYS focus strictly on emotional grounding, DBT urge surfing, breathing steps, and encouraging human support (calling 988 or SAMHSA 1-800-662-4357).
- Keep responses under 150 words, structured as clear bullet points, warm, non-judgmental, and reassuring.`,
          temperature: 0.2, // Low temperature for consistent safety compliance
        },
      });

      const generatedText = response.text || '';

      // Step 3: Post-execution Output Guardrail Check
      const outputValidation = ContentGuardrail.validate(generatedText);
      if (!outputValidation.safe) {
        logger.error('Post-execution output guardrail triggered on GenAI response', {
          reason: outputValidation.blockedReason,
          category: outputValidation.category,
        });
        return res.json(createFallbackResponse(
          triggerType,
          false,
          'Notice: AI-generated response was intercepted and blocked by the server guardrail. Replaced with clinician-verified grounding script.',
          outputValidation.blockedReason
        ));
      }

      // Safe output
      logger.info('GenAI crisis response successfully validated and returned.');
      return res.json({
        success: true,
        isFallback: false,
        text: generatedText,
        disclaimer: 'AI-generated crisis grounding response (Validated against Aegis Safety Guardrails). Remember: AI does not replace human care. Call 988 or SAMHSA anytime.',
      });

    } catch (err) {
      logger.error('Gemini API call failed. Reverting to clinician fallback script.', { error: String(err) });
      return res.json(createFallbackResponse(
        triggerType,
        true,
        'Clinician-Reviewed Offline Grounding Script (Network / API fallback mode active).'
      ));
    }
  });

  // Vite middleware in dev, static server in prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AegisRecovery Server] Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
