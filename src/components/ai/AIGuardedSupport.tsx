import React, { useState, useCallback, useMemo } from 'react';
import { ShieldCheck, Sparkles, Send, RefreshCw, AlertTriangle, CheckCircle, Phone, Mic, Volume2, VolumeX } from 'lucide-react';
import { ContentGuardrail } from '../../guardrails/contentFilter';
import { AuditLogStore } from '../../security/auditLogStore';
import { useSpeechRecognition, useTextToSpeech } from '../../hooks/useSpeech';

const ZERO_TYPING_PROMPTS = [
  {
    id: 'p1',
    label: 'Waves of Intense Alcohol Craving',
    prompt: 'I am experiencing an intense surge of urge to drink alcohol. Please guide me through an immediate DBT urge surfing grounding routine.',
    triggerType: 'craving',
  },
  {
    id: 'p2',
    label: 'Feeling Severe Anxiety/Panic',
    prompt: 'My chest is tight and I am starting to panic. Help me with a quick 5-4-3-2-1 sensory grounding exercise.',
    triggerType: 'panic',
  },
  {
    id: 'p3',
    label: 'Unsafe Environment / Peer Pressure',
    prompt: 'I am in an environment with substances and feel pressured. Give me a zero-guilt, fast exit script I can say out loud to leave.',
    triggerType: 'environment',
  },
  {
    id: 'p4',
    label: 'Loneliness and Isolation Trigger',
    prompt: 'I am feeling extremely isolated and lonely, which is a big trigger for me. Give me 3 safe, immediate actions I can take right now.',
    triggerType: 'isolation',
  },
] as const;

export const AIGuardedSupport: React.FC = React.memo(() => {
  const [customPrompt, setCustomPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<{ text: string; isFallback: boolean; disclaimer: string } | null>(null);
  
  const submitQuery = useCallback(async (text: string, triggerOverride?: string) => {
    if (!text.trim()) return;
    setLoading(true);
    setAiResult(null);

    const validation = ContentGuardrail.validate(text);
    const triggerType = triggerOverride || (text.toLowerCase().includes('panic') ? 'panic' : 'craving');

    if (!validation.safe) {
      AuditLogStore.addEntry(
        'ai_guardrail',
        'Intercepted Unsafe Client Prompt (Pre-Scan)',
        `Input blocked: ${validation.blockedReason}`,
        'crisis_transcript'
      );
    }

    try {
      const response = await fetch('/api/ai/crisis-support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text, triggerType }),
      });
      const data = await response.json();
      setAiResult(data);

      AuditLogStore.addEntry(
        data.isFallback ? 'ai_guardrail' : 'patient',
        data.isFallback ? 'Provided Clinician Fallback Script' : 'Provided Guarded AI Script',
        data.isFallback ? 'Server guardrail or API fallback enforced.' : 'GenAI output successfully validated and served.',
        'crisis_transcript'
      );
    } catch (error) {
      setAiResult({
        text: 'Network error communicating with Aegis Engine. Please utilize the offline Panic Tap section immediately.',
        isFallback: true,
        disclaimer: 'System network error. Clinician fallback failed.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const { isListening, startListening } = useSpeechRecognition((transcript) => {
    setCustomPrompt(transcript);
    submitQuery(transcript);
  });
  const { isSpeaking, speak } = useTextToSpeech();

  const preScan = useMemo(() => {
    if (!customPrompt.trim()) return { safe: true, blockedReason: '' };
    return ContentGuardrail.validate(customPrompt);
  }, [customPrompt]);

  return (
    <div id="ai-guarded-support-container" className="space-y-8 max-w-4xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div id="ai-hero-header" className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-4">
        <div id="ai-hero-badge-row" className="flex items-center gap-2">
          <span id="ai-hero-shield-pill" className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" /> Core Shield Active
          </span>
          <span id="ai-hero-model-pill" className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-semibold">
            Gemini 3.6 Flash Guarded Engine
          </span>
        </div>
        <div id="ai-hero-text-block" className="space-y-2">
          <h1 id="ai-hero-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <Sparkles className="w-7 h-7 text-indigo-400" />
            Guarded AI Recovery Grounding
          </h1>
          <p id="ai-hero-desc" className="text-slate-300 text-sm max-w-2xl leading-relaxed">
            Every AI generation is validated by a hard server-side deny-list filter before reaching your screen. Drug dosing, sourcing, and unsafe content are strictly blocked and replaced with clinician scripts. Multi-modal voice support is enabled.
          </p>
        </div>
      </div>

      <div id="zero-typing-prompts-section" className="space-y-3">
        <h2 id="zero-typing-prompts-heading" className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          Zero-Typing Tap Prompts
        </h2>
        
        <div id="zero-typing-prompts-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ZERO_TYPING_PROMPTS.map((item) => (
            <button
              id={`tap-prompt-btn-${item.id}`}
              key={item.id}
              onClick={() => {
                setCustomPrompt(item.prompt);
                submitQuery(item.prompt, item.triggerType);
              }}
              disabled={loading}
              aria-label={`Select prompt: ${item.label}`}
              className="p-4 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-left shadow-sm transition-all flex flex-col justify-between space-y-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <h3 id={`tap-prompt-title-${item.id}`} className="text-sm font-bold text-slate-900">{item.label}</h3>
              <p id={`tap-prompt-text-${item.id}`} className="text-xs text-slate-500 line-clamp-2">{item.prompt}</p>
              <span id={`tap-prompt-action-${item.id}`} className="text-[11px] text-indigo-600 font-bold flex items-center gap-1 pt-1">
                Tap to Generate Grounding Script &rarr;
              </span>
            </button>
          ))}
        </div>
      </div>

      <div id="custom-prompt-input-card" className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div id="custom-input-header" className="flex items-center justify-between">
          <label id="custom-input-label" htmlFor="custom-prompt-textarea" className="text-sm font-bold text-slate-900">
            Or Type / Speak Your Recovery Question
          </label>
          {customPrompt.trim().length > 0 && (
            <span id="prescan-indicator" className={`text-xs font-bold px-2.5 py-0.5 rounded-md flex items-center gap-1 ${
              preScan.safe ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
            }`}>
              {preScan.safe ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : <AlertTriangle className="w-3.5 h-3.5 text-red-600" />}
              {preScan.safe ? 'Pre-scan: Safe Prompt' : 'Pre-scan: Flagged Content'}
            </span>
          )}
        </div>
        
        <div id="custom-input-textarea-wrapper" className="relative">
          <textarea
            id="custom-prompt-textarea"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="e.g. 'I feel anxious and want to ride out a sudden surge without relapsing...'"
            rows={3}
            aria-label="Custom prompt input"
            className="w-full p-4 pr-12 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all resize-none"
          />
          <button
            id="voice-input-btn"
            onClick={startListening}
            aria-label={isListening ? "Listening..." : "Start voice input"}
            className={`absolute right-3 bottom-3 p-2 rounded-xl transition-all ${
              isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
            }`}
          >
            <Mic className="w-4 h-4" />
          </button>
        </div>

        {!preScan.safe && (
          <div id="prescan-blocked-warning" className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div>
              <strong>Prompt Pre-scan Warning:</strong> {preScan.blockedReason}
              <p id="prescan-blocked-hint" className="mt-0.5 text-red-700">Submitting this query will safely return a clinician-verified offline grounding script instead of GenAI.</p>
            </div>
          </div>
        )}

        <div id="custom-input-actions" className="flex justify-end gap-3">
          <button
            id="clear-prompt-btn"
            onClick={() => setCustomPrompt('')}
            disabled={!customPrompt}
            aria-label="Clear prompt"
            className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-slate-400 rounded-lg"
          >
            Clear
          </button>
          <button
            id="submit-prompt-btn"
            onClick={() => submitQuery(customPrompt)}
            disabled={loading || !customPrompt.trim()}
            aria-label="Generate Guarded Script"
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-md disabled:opacity-50 transition-all focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            {loading ? 'Validating & Generating...' : 'Generate Guarded Script'}
          </button>
        </div>
      </div>

      {aiResult && (
        <div id="ai-result-card" className={`rounded-3xl p-6 sm:p-8 border-2 shadow-lg space-y-4 transition-all ${
          aiResult.isFallback ? 'bg-amber-50/80 border-amber-300' : 'bg-white border-slate-900'
        }`}>
          <div id="ai-result-header" className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <span id="ai-result-badge" className={`px-3 py-1 text-xs font-bold rounded-lg flex items-center gap-1.5 ${
              aiResult.isFallback ? 'bg-amber-200 text-amber-900' : 'bg-indigo-100 text-indigo-900'
            }`}>
              {aiResult.isFallback ? <AlertTriangle className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />}
              {aiResult.isFallback ? 'Clinician Grounding Script (Guardrail / Fallback Active)' : 'GenAI Response (Guardrail Passed)'}
            </span>
            <div className="flex items-center gap-3">
              <button
                id="tts-read-btn"
                onClick={() => speak(aiResult.text)}
                aria-label={isSpeaking ? "Stop reading aloud" : "Read aloud"}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isSpeaking ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                {isSpeaking ? 'Stop Reading' : 'Listen Aloud'}
              </button>
              <a id="ai-result-hotline-link" href="tel:988" aria-label="Call 988 Crisis Line" className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> Need Human Help? Call 988
              </a>
            </div>
          </div>
          
          <div id="ai-result-body" className="text-sm font-medium text-slate-800 leading-relaxed whitespace-pre-wrap p-4 bg-white/80 rounded-2xl border border-slate-200/80">
            {aiResult.text}
          </div>
          <p id="ai-result-disclaimer" className="text-[11px] text-slate-500 italic pt-1 border-t border-slate-200">
            {aiResult.disclaimer}
          </p>
        </div>
      )}
    </div>
  );
});
