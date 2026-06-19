import { useState } from 'react';
import { Sparkles, Copy, RotateCcw, Minimize2, Maximize2, List, RefreshCw, CheckCircle, Clipboard } from 'lucide-react';

const SAMPLE_TEXT = `Deep Work by Cal Newport is about the ability to focus without distraction on a cognitively demanding task. It's a skill that allows you to quickly master complicated information and produce better results in less time.

Newport argues that deep work is becoming increasingly valuable in our economy, yet increasingly rare. The ability to perform deep work is the "superpower of the 21st century."

The book is divided into two parts: the first argues the case for deep work, and the second provides practical strategies for transforming your work habits to cultivate a deep work ethic.

Key rules include: work deeply (build rituals and routines), embrace boredom (train your ability to concentrate), quit social media, and drain the shallows (reduce low-value activities).

Newport proposes several "deep work philosophies" including the monastic approach (eliminating all distractions), the bimodal approach (alternating between deep and shallow work), the rhythmic approach (scheduling regular deep work sessions), and the journalistic approach (fitting in deep work whenever possible).`;

const MOCK_SUMMARY = `## Summary: Deep Work by Cal Newport

**Core Concept:** Deep work is the ability to focus without distraction on cognitively demanding tasks — a rare and increasingly valuable skill in today's economy.

**Key Arguments:**
- Deep work produces elite-level output and helps you learn complicated skills faster
- Shallow work (meetings, email, social media) is becoming the default, making deep work even more rare
- The ability to do deep work is a "superpower of the 21st century"

**Four Deep Work Philosophies:**
1. **Monastic** — Eliminate all distractions completely
2. **Bimodal** — Alternate between deep and shallow work periods
3. **Rhythmic** — Schedule regular deep work sessions daily
4. **Journalistic** — Fit in deep work whenever time allows

**Actionable Takeaways:**
- Build rituals and routines around focused work
- Train yourself to embrace boredom and resist distraction
- Reduce or eliminate social media usage
- Identify and minimize shallow work in your schedule`;

const MOCK_BULLETS = `• Deep work = focused, distraction-free cognitive work
• Increasingly rare yet increasingly valuable skill
• Produces better results in less time
• Four philosophies: monastic, bimodal, rhythmic, journalistic
• Key rules: work deeply, embrace boredom, quit social media
• Drain shallow activities from your schedule
• Train concentration like a muscle`;

const MOCK_SIMPLIFIED = `**Deep Work - The Simple Version**

Basically: Focused work without distractions = better results, faster learning.

Why it matters: In a world full of notifications and interruptions, most people can't focus deeply anymore. If you can, you have a huge advantage.

How to do it:
- Pick a method that works for you (all-day focus vs daily sessions)
- Build habits around focused work time
- Avoid social media and unnecessary meetings
- Practice ignoring distractions (it's a skill you build over time)`;

const MOCK_EXPANDED = `## Deep Work: An Expanded Analysis

**Introduction & Context**

Cal Newport's "Deep Work" arrives at a critical moment in knowledge work history. As digital connectivity has exploded over the past decade, the average professional's ability to sustain focused attention has declined dramatically. Newport's thesis is simultaneously alarming and empowering: the very thing most of us have lost is also the most valuable thing we can develop.

**The Economic Argument**

Newport frames deep work as a market advantage. In the modern knowledge economy, two types of workers will thrive: highly skilled specialists who can work with intelligent machines, and superstars who can produce at a high level in any field. Both require the ability to learn hard things quickly and produce at an elite level — both of which require deep work.

**Neurological Basis**

The book draws on research suggesting that the brain's default mode network (activated during distraction) is essentially the opposite of the focused attention required for deep work. Every time you switch tasks or check your phone, you create what Newport calls "attention residue" — cognitive fragments of the previous task that impair performance on the next.`;

export default function SummarizerPage() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState(null);
  const [copied, setCopied] = useState(false);
  const [activeMode, setActiveMode] = useState(null);

  const simulate = (action, result) => {
    setLoadingAction(action);
    setLoading(true);
    setTimeout(() => {
      setOutput(result);
      setLoading(false);
      setLoadingAction(null);
      setActiveMode(action);
    }, 1800);
  };

  const handleSummarize = () => simulate('summarize', MOCK_SUMMARY);

  const handleAction = (action) => {
    if (!output && !input) return;
    const results = {
      rewrite: MOCK_SIMPLIFIED,
      simplify: MOCK_SIMPLIFIED,
      expand: MOCK_EXPANDED,
      bullets: MOCK_BULLETS,
    };
    simulate(action, results[action] || output);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLoadSample = () => setInput(SAMPLE_TEXT);

  const actions = [
    { id: 'rewrite', label: 'Rewrite', icon: RefreshCw, color: 'text-cyan-400', bg: 'hover:bg-cyan-500/10 hover:border-cyan-500/30' },
    { id: 'simplify', label: 'Simplify', icon: Minimize2, color: 'text-emerald-400', bg: 'hover:bg-emerald-500/10 hover:border-emerald-500/30' },
    { id: 'expand', label: 'Expand', icon: Maximize2, color: 'text-blue-400', bg: 'hover:bg-blue-500/10 hover:border-blue-500/30' },
    { id: 'bullets', label: 'Bullet Points', icon: List, color: 'text-amber-400', bg: 'hover:bg-amber-500/10 hover:border-amber-500/30' },
  ];

  const wordCount = input.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">AI Summarizer</h2>
        <p className="text-slate-400 text-sm mt-0.5">Paste your notes and let AI generate instant summaries, rewrites, and more.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input panel */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-300">Input Text</label>
            <div className="flex items-center gap-3">
              {wordCount > 0 && <span className="text-xs text-slate-500">{wordCount} words</span>}
              <button
                onClick={handleLoadSample}
                className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Load sample
              </button>
              {input && (
                <button onClick={() => { setInput(''); setOutput(''); setActiveMode(null); }} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="relative">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Paste your note content here to summarize, rewrite, or transform with AI..."
              className="w-full h-64 lg:h-80 glass border border-white/8 rounded-2xl p-4 text-sm text-slate-300 placeholder-slate-600 outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none leading-relaxed"
            />
          </div>

          <button
            onClick={handleSummarize}
            disabled={!input.trim() || loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition-all hover:shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading && loadingAction === 'summarize' ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating summary...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 group-hover:animate-pulse" />
                Summarize with AI
              </>
            )}
          </button>
        </div>

        {/* Output panel */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-300">AI Output</label>
            {output && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors group"
              >
                {copied ? (
                  <><CheckCircle className="w-3.5 h-3.5 text-emerald-400" /><span className="text-emerald-400">Copied!</span></>
                ) : (
                  <><Copy className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />Copy</>
                )}
              </button>
            )}
          </div>

          <div className={`relative h-64 lg:h-80 glass rounded-2xl border transition-all duration-300 ${
            output ? 'border-cyan-500/20' : 'border-white/5'
          }`}>
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
                  </div>
                  <div className="absolute -inset-2 border-2 border-cyan-500/20 rounded-2xl animate-ping" />
                </div>
                <div className="space-y-2 w-48">
                  {[100, 80, 90].map((w, i) => (
                    <div key={i} className={`h-2 bg-white/5 rounded-full shimmer`} style={{ width: `${w}%`, animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
                <p className="text-sm text-slate-400">AI is thinking...</p>
              </div>
            ) : output ? (
              <div className="absolute inset-0 overflow-y-auto p-4 prose prose-invert prose-sm max-w-none">
                <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{output}</div>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6">
                <div className="w-14 h-14 rounded-2xl glass border border-white/8 flex items-center justify-center">
                  <Clipboard className="w-6 h-6 text-slate-600" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Your AI summary will appear here</p>
                  <p className="text-slate-600 text-xs mt-1">Paste text and click Summarize</p>
                </div>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-2">
            {actions.map(action => {
              const Icon = action.icon;
              const isActive = activeMode === action.id;
              return (
                <button
                  key={action.id}
                  onClick={() => handleAction(action.id)}
                  disabled={(!output && !input) || (loading && loadingAction !== action.id)}
                  className={`flex items-center justify-center gap-2 py-2.5 glass border text-sm font-medium rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed
                    ${isActive ? `border-opacity-50 bg-opacity-10 ${action.color}` : `border-white/8 text-slate-400 ${action.bg}`}
                  `}
                >
                  {loading && loadingAction === action.id ? (
                    <div className="w-4 h-4 border-2 border-white/20 border-t-current rounded-full animate-spin" />
                  ) : (
                    <Icon className={`w-4 h-4 ${isActive ? action.color : ''}`} />
                  )}
                  <span className={isActive ? action.color : ''}>{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="glass rounded-2xl border border-white/5 p-4">
        <p className="text-xs font-medium text-slate-400 mb-3">Tips for best results</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { tip: 'Paste full paragraphs for richer summaries', icon: '📝' },
            { tip: 'Use "Bullet Points" for quick study notes', icon: '⚡' },
            { tip: 'Try "Expand" to add depth to short notes', icon: '🔍' },
          ].map(item => (
            <div key={item.tip} className="flex items-start gap-2.5">
              <span className="text-base">{item.icon}</span>
              <p className="text-xs text-slate-500 leading-relaxed">{item.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
