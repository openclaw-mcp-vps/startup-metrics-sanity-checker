export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Investor Readiness Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Embarrassing Yourself<br />
          <span className="text-[#58a6ff]">In Front of Investors</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Paste your startup metrics and get an instant sanity check. Catch contradictions, red flags, and math errors before your pitch deck goes out.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Validating — $99/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* What it checks */}
      <section className="mb-20">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">What Gets Checked</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            ["MRR vs ARR Consistency", "Flags when ARR doesn't equal 12× MRR."],
            ["Churn vs Retention Math", "Catches when churn + retention ≠ 100%."],
            ["CAC Payback Period", "Validates CAC against LTV and gross margin."],
            ["Growth Rate Plausibility", "Detects hockey-stick claims without supporting data."],
            ["Burn Rate vs Runway", "Checks if stated runway matches cash and burn."],
            ["Cohort Retention Logic", "Ensures cohort curves don't defy gravity."],
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <p className="text-[#58a6ff] font-semibold text-sm mb-1">{title}</p>
              <p className="text-[#8b949e] text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#8b949e] text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$99</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            {[
              "Unlimited metric validations",
              "Detailed red flag reports",
              "Investor-ready PDF exports",
              "Historical validation history",
              "Priority email support",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-sm transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "Who is this for?",
              "Startup founders preparing for seed, Series A, or any investor meeting who want to make sure their metrics are internally consistent and defensible."
            ],
            [
              "How does the validation work?",
              "You input your key metrics (MRR, churn, CAC, LTV, burn, runway, etc.) and our engine runs dozens of consistency checks, flagging anything that contradicts itself or looks implausible to an experienced investor."
            ],
            [
              "Can I cancel anytime?",
              "Yes. Your subscription is month-to-month with no lock-in. Cancel from your billing portal at any time and you won't be charged again."
            ],
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <p className="text-white font-semibold mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Startup Metrics Sanity Checker. All rights reserved.
      </footer>
    </main>
  );
}
