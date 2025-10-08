import { BarChart } from './BarChart';
import { LineChart } from './LineChart';
import { DonutChart } from './DonutChart';

export function ProductReport() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12">
        <header className="border-b border-gray-200 pb-6 sm:pb-8 mb-6 sm:mb-10">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="flex items-start gap-4">
              <img 
                src="/favicons/android-icon-96x96.png" 
                alt="Capsona Logo" 
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl shadow-sm"
              />
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-black mb-2">
                  Capsona
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  Voice Dictation That Thinks With You
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4 text-xs text-gray-500">
                  <span>v0.2.3</span>
                  <span>Mac + Windows</span>
                  <span>AI-Powered</span>
                </div>
              </div>
            </div>
            <div className="text-left sm:text-right text-xs text-gray-500">
              <p>Product Report</p>
              <p>Q4 2025</p>
            </div>
          </div>
        </header>

        <section className="mb-8 sm:mb-12 bg-black text-white p-6 sm:p-8 rounded-lg">
          <h2 className="text-lg sm:text-xl font-medium mb-3 sm:mb-4">
            Long-Term Vision
          </h2>
          <p className="text-sm sm:text-base leading-relaxed mb-4">
            We're building the OS layer for human–AI communication — where speaking becomes the new typing.
          </p>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Capsona is just the start; we want to redefine how humans and computers collaborate, through intelligent voice-first systems that understand intent, not just input.
          </p>
        </section>

        <section className="mb-8 sm:mb-12">
          <h2 className="text-lg sm:text-xl font-medium text-black mb-3 sm:mb-4 pb-2 border-b border-gray-100">
            The Problem
          </h2>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
            Professionals waste 3–4 hours daily typing, editing, and reformatting text across apps — that's 900+ hours a year lost to manual input.
          </p>
          <div className="bg-gray-50 p-4 sm:p-5 rounded text-xs space-y-2 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Manual re-editing required</span>
              <span className="font-medium text-black">74%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Average accuracy of existing tools</span>
              <span className="font-medium text-black">85–88%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Contextual understanding</span>
              <span className="font-medium text-black">0%</span>
            </div>
          </div>
          <p className="text-xs text-gray-600 italic">
            The result: Lower productivity, context loss, and user fatigue — especially for creators, founders, and students managing high-context workflows.
          </p>
        </section>

        <section className="mb-8 sm:mb-12">
          <h2 className="text-lg sm:text-xl font-medium text-black mb-3 sm:mb-4 pb-2 border-b border-gray-100">
            Our Solution
          </h2>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-6">
            Capsona is the world's first AI-powered voice assistant that understands meaning — not just words. It merges real-time transcription, semantic intelligence, and memory recall to deliver voice-driven productivity anywhere you type.
          </p>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 mb-6">
            <div className="bg-black text-white p-3 sm:p-4 md:p-5 rounded">
              <div className="text-lg sm:text-xl md:text-2xl font-light mb-1">68%</div>
              <div className="text-xs text-gray-300">Faster content creation</div>
            </div>
            <div className="bg-black text-white p-3 sm:p-4 md:p-5 rounded">
              <div className="text-lg sm:text-xl md:text-2xl font-light mb-1">82%</div>
              <div className="text-xs text-gray-300">Reduction in post-editing</div>
            </div>
            <div className="bg-black text-white p-3 sm:p-4 md:p-5 rounded">
              <div className="text-lg sm:text-xl md:text-2xl font-light mb-1">52%</div>
              <div className="text-xs text-gray-300">Increase in workflow efficiency</div>
            </div>
          </div>

          <p className="text-xs text-gray-600 italic">
            Capsona doesn't just transcribe — it listens, interprets, formats, and remembers your context.
          </p>
        </section>

        <section className="mb-8 sm:mb-12">
          <h2 className="text-lg sm:text-xl font-medium text-black mb-3 sm:mb-4 pb-2 border-b border-gray-100">
            How It Works
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="inline-block min-w-full align-middle">
              <div className="overflow-hidden border-t border-b sm:border border-gray-200 sm:rounded">
                <table className="min-w-full text-xs">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left py-2 sm:py-3 px-3 sm:px-4 font-medium text-gray-700">Feature</th>
                      <th className="text-left py-2 sm:py-3 px-3 sm:px-4 font-medium text-gray-700 hidden sm:table-cell">Function</th>
                      <th className="text-left py-2 sm:py-3 px-3 sm:px-4 font-medium text-gray-700">Impact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50">
                      <td className="py-2 sm:py-3 px-3 sm:px-4 font-medium text-black">Transcription Mode</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-600 hidden sm:table-cell">99% accurate live transcription across apps</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-700">3× faster typing</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-2 sm:py-3 px-3 sm:px-4 font-medium text-black">Intelligence Mode</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-600 hidden sm:table-cell">Generates text, emails, and documents</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-700">50% faster drafting</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-2 sm:py-3 px-3 sm:px-4 font-medium text-black">Memory Mode</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-600 hidden sm:table-cell">Recalls names, facts, or events</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-700">Saves 1.5 hours/day</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-2 sm:py-3 px-3 sm:px-4 font-medium text-black">Note Mode</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-600 hidden sm:table-cell">Auto-structures notes with AI</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-700">80% less cleanup time</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-2 sm:py-3 px-3 sm:px-4 font-medium text-black">Privacy-First</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-600 hidden sm:table-cell">End-to-end encryption</td>
                      <td className="py-2 sm:py-3 px-3 sm:px-4 text-gray-700">Zero data risk</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-4 italic">
            Average voice speed: 180 wpm → 4× faster than typing (45 wpm)
          </p>
        </section>

        <section className="mb-8 sm:mb-12">
          <h2 className="text-lg sm:text-xl font-medium text-black mb-3 sm:mb-4 pb-2 border-b border-gray-100">
            Market Opportunity
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <div>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Global Voice Assistant Market (2030)</span>
                  <span className="font-medium text-black">₹4.1 Lakh Cr</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">CAGR</span>
                  <span className="font-medium text-black">17.2%</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Addressable Segment</span>
                  <span className="font-medium text-black">220M professionals</span>
                </div>
              </div>
            </div>
            <div>
              <LineChart />
            </div>
          </div>
          <div className="bg-gray-50 p-4 sm:p-5 rounded text-xs space-y-2">
            <p className="font-medium text-black mb-2">Capsona's Position:</p>
            <p className="text-gray-700 leading-relaxed">
              "Voice layer for AI productivity" — combining dictation + intelligence + memory
            </p>
            <p className="text-gray-700 leading-relaxed">
              No direct competitor combines all three at consumer scale.
            </p>
          </div>
        </section>

        <section className="mb-8 sm:mb-12">
          <h2 className="text-lg sm:text-xl font-medium text-black mb-3 sm:mb-4 pb-2 border-b border-gray-100">
            Rollout Plan
          </h2>

          <div className="mb-6 bg-gray-50 p-4 sm:p-5 rounded border border-gray-200">
            <p className="text-xs sm:text-sm text-gray-700 mb-2">
              Want early access to Capsona?
            </p>
            <p className="text-xs text-gray-600">
              Visit <a href="https://capsona.com" target="_blank" rel="noopener noreferrer" className="text-black font-medium underline hover:text-gray-700 transition-colors">capsona.com</a> to register for updates and launch notifications.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-gray-100 gap-2">
              <div className="flex-1">
                <div className="font-medium text-black mb-1">v0.1 – Core Transcription</div>
                <div className="text-gray-600">99% accurate live transcription</div>
              </div>
              <div className="bg-black text-white px-3 py-1 rounded text-xs self-start sm:self-auto">
                Launch Scheduled
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-gray-100 gap-2">
              <div className="flex-1">
                <div className="font-medium text-black mb-1">v0.3 – Intelligence Mode</div>
                <div className="text-gray-600">AI content & document generation</div>
              </div>
              <div className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs self-start sm:self-auto">
                Internal Testing
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-gray-100 gap-2">
              <div className="flex-1">
                <div className="font-medium text-black mb-1">v0.4 – Memory Mode</div>
                <div className="text-gray-600">Semantic recall of facts</div>
              </div>
              <div className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs self-start sm:self-auto">
                Internal Testing
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-gray-100 gap-2">
              <div className="flex-1">
                <div className="font-medium text-black mb-1">v0.5 – Note Mode</div>
                <div className="text-gray-600">Smart note formatting</div>
              </div>
              <div className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs self-start sm:self-auto">
                Internal Testing
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-gray-100 gap-2">
              <div className="flex-1">
                <div className="font-medium text-black mb-1">v1.0 – Agentic Mode</div>
                <div className="text-gray-600">Multi-step AI voice actions</div>
              </div>
              <div className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs self-start sm:self-auto">
                Under Development
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-gray-100 gap-2">
              <div className="flex-1">
                <div className="font-medium text-black mb-1">v1.1 – MCP Servers</div>
                <div className="text-gray-600">Local/Hybrid LLM processing</div>
              </div>
              <div className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs self-start sm:self-auto">
                Under Development
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8 sm:mb-12">
          <h2 className="text-lg sm:text-xl font-medium text-black mb-3 sm:mb-4 pb-2 border-b border-gray-100">
            Adoption & Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <div>
              <h3 className="text-sm font-medium text-black mb-3">Early Access Results</h3>
              <BarChart />
            </div>
            <div>
              <h3 className="text-sm font-medium text-black mb-3">User Base Composition</h3>
              <DonutChart />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-xs">
            <div className="border border-gray-200 p-3 sm:p-4 rounded">
              <div className="text-xl sm:text-2xl font-light text-black mb-1">96%</div>
              <div className="text-gray-600">Intent recognition accuracy</div>
            </div>
            <div className="border border-gray-200 p-3 sm:p-4 rounded">
              <div className="text-xl sm:text-2xl font-light text-black mb-1">78%</div>
              <div className="text-gray-600">Daily active usage</div>
            </div>
            <div className="border border-gray-200 p-3 sm:p-4 rounded">
              <div className="text-xl sm:text-2xl font-light text-black mb-1">4×</div>
              <div className="text-gray-600">Faster text generation</div>
            </div>
            <div className="border border-gray-200 p-3 sm:p-4 rounded">
              <div className="text-xl sm:text-2xl font-light text-black mb-1">&lt;100ms</div>
              <div className="text-gray-600">Average response latency</div>
            </div>
          </div>
        </section>

        <section className="mb-8 sm:mb-12">
          <h2 className="text-lg sm:text-xl font-medium text-black mb-3 sm:mb-4 pb-2 border-b border-gray-100">
            Growth Strategy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="border border-gray-200 p-4 sm:p-5 rounded">
              <h3 className="text-sm font-medium text-black mb-3">Short-Term (6 months)</h3>
              <ul className="space-y-2 text-xs text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2 text-gray-400">→</span>
                  <span>Cross-platform rollout: Windows + Mac</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-gray-400">→</span>
                  <span>50,000 paying users @ ₹99/month = ₹49.5L MRR (~$59K)</span>
                </li>
              </ul>
            </div>
            <div className="border border-gray-200 p-4 sm:p-5 rounded">
              <h3 className="text-sm font-medium text-black mb-3">Long-Term (18–24 months)</h3>
              <ul className="space-y-2 text-xs text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2 text-gray-400">→</span>
                  <span>Enterprise integrations: CRM, Notion, Docs</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-gray-400">→</span>
                  <span>Capsona Pro (Team Memory + Private LLM): ₹499/month</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-gray-400">→</span>
                  <span>Target: 100,000 active users → ₹5Cr MRR (~$600K)</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-8 sm:mb-12">
          <h2 className="text-lg sm:text-xl font-medium text-black mb-3 sm:mb-4 pb-2 border-b border-gray-100">
            Return on Investment (ROI)
          </h2>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-6">
            Capsona transforms time into value. Power users save up to 3-4 hours daily on typing and editing tasks. For just ₹99/month, even conservative estimates show massive ROI for knowledge workers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6">
            <div className="bg-black text-white p-4 sm:p-5 rounded">
              <div className="text-2xl sm:text-3xl font-light mb-2">60-90 hrs</div>
              <div className="text-xs text-gray-300 mb-3">Saved per month</div>
              <div className="text-xs text-gray-400">For power users (3-4 hrs/day)</div>
            </div>
            <div className="bg-black text-white p-4 sm:p-5 rounded">
              <div className="text-2xl sm:text-3xl font-light mb-2">₹60K-₹90K</div>
              <div className="text-xs text-gray-300 mb-3">Value generated monthly</div>
              <div className="text-xs text-gray-400">@ ₹1,000/hour billable rate</div>
            </div>
            <div className="bg-black text-white p-4 sm:p-5 rounded">
              <div className="text-2xl sm:text-3xl font-light mb-2">600-900×</div>
              <div className="text-xs text-gray-300 mb-3">ROI multiplier</div>
              <div className="text-xs text-gray-400">Compared to ₹99/month cost</div>
            </div>
          </div>

          <div className="border border-gray-200 rounded p-4 sm:p-5">
            <h3 className="text-sm font-medium text-black mb-3">Cost-Benefit Analysis (Conservative)</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Monthly subscription cost</span>
                <span className="font-medium text-black">₹99</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Time saved (60 hrs @ ₹1,000/hr)</span>
                <span className="font-medium text-black">₹60,000</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Productivity gains (52% efficiency boost)</span>
                <span className="font-medium text-black">Priceless</span>
              </div>
              <div className="flex justify-between py-2 bg-gray-50 -mx-4 sm:-mx-5 px-4 sm:px-5">
                <span className="text-black font-medium">Net monthly value</span>
                <span className="font-bold text-black">₹59,901</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-600 mt-4 italic">
            *Power users can save 3-4 hours daily. Individual results may vary depending on usage patterns and hourly rates.
          </p>
        </section>

        <footer className="border-t border-gray-200 pt-6 sm:pt-8 text-xs text-gray-600">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <p>
                <a href="mailto:hello@mockello.com" className="text-black font-medium underline hover:text-gray-700 transition-colors">hello@mockello.com</a>
              </p>
              <p>
                <a href="https://www.capsona.com" target="_blank" rel="noopener noreferrer" className="text-black font-medium underline hover:text-gray-700 transition-colors">www.capsona.com</a>
              </p>
              <p>
                YouTube: <a href="https://www.youtube.com/@Capsona-voice" target="_blank" rel="noopener noreferrer" className="text-black font-medium underline hover:text-gray-700 transition-colors">Capsona</a>
              </p>
            </div>
            <div className="text-left sm:text-right text-gray-400">
              <p>Product Report v0.2.3</p>
              <p>Generated Q4 2025</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
