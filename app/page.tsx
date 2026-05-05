export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          For AI SaaS Founders
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Track AI Prompt Costs<br />
          <span className="text-[#58a6ff]">Per Customer</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Know exactly how much each user costs you in AI API calls. Monitor usage per session, calculate real profit margins, and get instant alerts before unprofitable users drain your budget.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start Tracking — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card surprises.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { stat: 'Per-user cost tracking', desc: 'Break down every API call by user session in real time.' },
            { stat: 'Profit margin alerts', desc: 'Get notified the moment a user crosses your cost threshold.' },
            { stat: 'Webhook + JS SDK', desc: 'Integrate in minutes with any AI-powered product.' }
          ].map((f) => (
            <div key={f.stat} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <p className="font-semibold text-white mb-1">{f.stat}</p>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#58a6ff] bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$29</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited user sessions tracked',
              'Real-time cost dashboard',
              'Profit margin calculations',
              'Threshold alerts via email & webhook',
              'JavaScript SDK + REST API',
              'Priority support'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does per-user cost tracking work?',
              a: 'You instrument your app with our JavaScript SDK or send events via webhook. Each API call is tagged with a user ID, and we aggregate costs in real time on your dashboard.'
            },
            {
              q: 'Which AI providers are supported?',
              a: 'OpenAI, Anthropic, Cohere, Mistral, and any provider with a token-based pricing model. Custom pricing tables are supported too.'
            },
            {
              q: 'What happens when a user exceeds my threshold?',
              a: 'You receive an instant alert via email and/or webhook. You can then rate-limit, upsell, or block that user — the action is always yours to take.'
            }
          ].map((faq) => (
            <div key={faq.q} className="p-6 rounded-xl bg-[#161b22] border border-[#30363d]">
              <p className="font-semibold text-white mb-2">{faq.q}</p>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} PromptCost. All rights reserved.
      </footer>
    </main>
  )
}
