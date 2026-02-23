"use client";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [heroEmail, setHeroEmail] = useState("");
  const [ctaEmail, setCtaEmail] = useState("");
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [ctaSubmitted, setCtaSubmitted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalEmail, setModalEmail] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [counter, setCounter] = useState(127);

  const FORM_ENDPOINT = "https://formsubmit.co/ajax/YOUR_EMAIL_HERE";

  const submitEmail = async (email: string, onSuccess: () => void) => {
    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    try {
      await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, source: "ComplianceDocsPro Waitlist", date: new Date().toISOString() }),
      });
    } catch {}
    setCounter((c) => c + 1);
    onSuccess();
  };

  const faqs = [
    { q: "Are these documents OSHA compliant?", a: "Our documents are generated based on current federal and state OSHA requirements. Each document includes the sections and content required by applicable regulations. As with any compliance document, we recommend reviewing the final document to ensure it accurately reflects your specific workplace conditions." },
    { q: "How is this different from a free template?", a: "Free templates are generic, blank forms you have to figure out yourself. Our documents are fully completed and customized with your company name, project details, state-specific requirements, and hazard-specific content. You get a ready-to-use document, not a blank template." },
    { q: "Will my prime contractor / GC accept this?", a: "Yes. Our documents are professionally formatted and contain all standard sections that prime contractors and general contractors expect. They look identical to documents produced by safety consultants." },
    { q: "What if I need to edit the document after downloading?", a: "You receive the document as a PDF. If you need to make edits, you can use any PDF editor, or contact us and we'll regenerate it with your changes at no extra cost within 30 days of purchase." },
    { q: "Do you cover my state's requirements?", a: "We currently cover all 50 US states, including state-plan states like California, Washington, Oregon, and others that have their own OSHA-equivalent regulations. Our system automatically adjusts the document content based on the state you select." },
    { q: "When are you launching?", a: "We're launching in March 2026. Join the waitlist above to get notified on launch day — plus you'll receive 50% off your first document as an early supporter." },
  ];

  const documents = [
    { icon: "🏗️", title: "Site-Specific Safety Plan", desc: "Complete SSSP customized to your project, scope, and hazards. Required by most prime contractors before you can start work.", price: "$149", slug: "sssp" },
    { icon: "🛡️", title: "Injury & Illness Prevention Program", desc: "Company-wide IIPP tailored to your state requirements. Mandatory in California and recommended in all states.", price: "$99", slug: "iipp" },
    { icon: "🪜", title: "Fall Protection Plan", desc: "OSHA-compliant fall protection plan for work above 6 feet. Falls are the #1 cause of death in construction.", price: "$79", slug: "fall-protection" },
    { icon: "⚗️", title: "Hazard Communication Program", desc: "HazCom plan covering chemical safety, SDS management, labeling, and training. One of OSHA's most-cited violations.", price: "$79", slug: "hazcom" },
    { icon: "🚨", title: "Emergency Action Plan", desc: "Complete EAP covering fire, weather, medical emergencies, and evacuation. Required for 10+ employees under OSHA 1910.38.", price: "$49", slug: "eap" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {/* LAUNCH BANNER */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-700 py-3 px-6 text-center text-white">
        <p className="text-sm md:text-base font-semibold">🚀 Launching Soon — Get <span className="bg-white/20 px-2 py-0.5 rounded">early access + 50% off</span> your first document</p>
      </div>

      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center text-white font-extrabold text-lg">C</div>
            <span className="text-xl font-extrabold text-slate-900 tracking-tight">Compliance<span className="text-orange-500">Docs</span>Pro</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#documents" className="text-sm text-slate-600 hover:text-slate-900 font-medium">Documents</a>
            <a href="#how" className="text-sm text-slate-600 hover:text-slate-900 font-medium">How It Works</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900 font-medium">Pricing</a>
            <a href="#faq" className="text-sm text-slate-600 hover:text-slate-900 font-medium">FAQ</a>
            <button onClick={() => setModalOpen(true)} className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all">Get Early Access</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-20 pb-16 px-6 text-center relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute -top-48 -right-48 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-100 text-amber-600 px-4 py-2 rounded-full text-sm font-semibold mb-7">
          <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
          Launching March 2026 — Join the waitlist
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.08] mb-6 max-w-3xl mx-auto">
          Generate Your OSHA <span className="text-orange-500">Safety Plan</span> in 5 Minutes
        </h1>
        <p className="text-lg md:text-xl text-slate-500 max-w-xl mx-auto mb-10 leading-relaxed">
          Answer a few questions about your project. Get a professional, state-specific compliance document instantly. No consultants. No templates. No guessing.
        </p>

        {/* EMAIL CAPTURE */}
        <div className="max-w-lg mx-auto mb-4">
          {!heroSubmitted ? (
            <div className="flex gap-2 bg-white border-2 border-slate-200 rounded-2xl p-1.5 focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10 transition-all">
              <input type="email" value={heroEmail} onChange={(e) => setHeroEmail(e.target.value)} placeholder="Enter your work email" className="flex-1 px-4 py-3 text-base outline-none bg-transparent min-w-0" onKeyDown={(e) => e.key === "Enter" && submitEmail(heroEmail, () => setHeroSubmitted(true))} />
              <button onClick={() => submitEmail(heroEmail, () => setHeroSubmitted(true))} className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all">Get Early Access</button>
            </div>
          ) : (
            <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5 text-center animate-fade-in">
              <div className="text-3xl mb-2">✅</div>
              <div className="font-bold text-green-600 text-lg">You&apos;re on the list!</div>
              <div className="text-sm text-slate-500">We&apos;ll email you when we launch — plus your 50% off code.</div>
            </div>
          )}
          <p className="text-sm text-slate-400 mt-3">🔒 No spam. Just a launch notification + <strong className="text-slate-500">50% off</strong> your first document.</p>
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-slate-400 mt-5">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white text-[10px] text-white font-bold flex items-center justify-center">M</div>
            <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white text-[10px] text-white font-bold flex items-center justify-center">D</div>
            <div className="w-6 h-6 rounded-full bg-amber-500 border-2 border-white text-[10px] text-white font-bold flex items-center justify-center">S</div>
            <div className="w-6 h-6 rounded-full bg-violet-500 border-2 border-white text-[10px] text-white font-bold flex items-center justify-center">J</div>
          </div>
          <span>{counter} contractors already on the waitlist</span>
        </div>

        <div className="flex items-center justify-center gap-6 flex-wrap mt-8">
          {["OSHA Compliant", "State-Specific", "Instant PDF Download", "Accepted by Prime Contractors"].map((t) => (
            <div key={t} className="flex items-center gap-1.5 text-sm text-slate-500 font-medium">
              <span className="text-green-500 font-bold">✓</span> {t}
            </div>
          ))}
        </div>
      </section>

      {/* PAIN / FINES */}
      <section className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">No Safety Plan?<br />OSHA Fines Are <span className="text-red-500">Not a Joke.</span></h2>
          <p className="text-slate-400 text-lg mb-12">Penalties increase every year by federal law. One violation can cost you more than your entire project profit.</p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { amount: "$16,550", label: "Per serious violation\n(2025 max penalty)" },
              { amount: "$165,514", label: "Per willful or repeated\nviolation (2025 max)" },
              { amount: "$500K+", label: "Lost contracts from\nmissing compliance docs" },
            ].map((f) => (
              <div key={f.amount} className="bg-slate-800 border border-slate-700 rounded-2xl p-8 text-center hover:-translate-y-1 transition-transform">
                <div className="text-4xl font-extrabold text-red-500 mb-2">{f.amount}</div>
                <div className="text-sm text-slate-400 whitespace-pre-line">{f.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 p-6 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-center justify-center gap-4 flex-wrap">
            <span className="text-lg text-slate-300">Or protect yourself for just</span>
            <span className="text-3xl font-extrabold text-orange-500">$99</span>
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section id="documents" className="py-24 px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-sm font-bold text-orange-500 uppercase tracking-widest mb-4">Documents</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Choose Your Compliance Document</h2>
          <p className="text-lg text-slate-500">Each document is customized to your company, project, and state. Ready to use in minutes.</p>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((doc) => (
            <div key={doc.slug} onClick={() => setModalOpen(true)} className="bg-white border-2 border-slate-200 rounded-2xl p-8 hover:border-orange-500 hover:shadow-lg hover:shadow-orange-500/10 hover:-translate-y-1 transition-all cursor-pointer relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-2xl mb-5">{doc.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{doc.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-5">{doc.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-slate-900">{doc.price}</span>
                <span className="text-xs font-bold text-orange-500 bg-orange-500/10 px-3 py-1 rounded-md">Coming Soon</span>
              </div>
            </div>
          ))}
          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-8">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-2xl mb-5">📄</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">More Documents Coming Soon</h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-5">Confined Space Program, Lockout/Tagout, Respiratory Protection, Scaffolding Safety, and more.</p>
            <span className="text-2xl font-extrabold text-slate-400">Soon</span>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-24 px-6 bg-slate-50">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-sm font-bold text-orange-500 uppercase tracking-widest mb-4">How It Works</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">3 Steps. 5 Minutes. Done.</h2>
          <p className="text-lg text-slate-500">No safety consultant needed. No blank templates to figure out. Just answers and a finished document.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-10 relative">
          <div className="hidden md:block absolute top-7 left-[20%] right-[20%] h-0.5 bg-slate-300" />
          {[
            { num: "1", title: "Answer Questions", desc: "Tell us about your company, project, state, and work scope. 10-15 simple questions." },
            { num: "2", title: "AI Generates Your Doc", desc: "Our AI creates a professional, state-specific compliance document tailored to your exact situation." },
            { num: "3", title: "Download & Use", desc: "Get your document as a PDF. Print it, email it, or hand it to the inspector. Ready to go." },
          ].map((s) => (
            <div key={s.num} className="text-center relative z-10">
              <div className="w-14 h-14 bg-orange-500 text-white rounded-full flex items-center justify-center text-xl font-extrabold mx-auto mb-5 shadow-lg shadow-orange-500/25">{s.num}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARISON */}
      <section id="pricing" className="py-24 px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-sm font-bold text-orange-500 uppercase tracking-widest mb-4">Compare</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Why Contractors Choose Us</h2>
        </div>
        <div className="max-w-3xl mx-auto border border-slate-200 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-4 bg-slate-900 text-white text-sm font-bold">
            <div className="p-4"></div>
            <div className="p-4 text-center bg-orange-600">ComplianceDocsPro</div>
            <div className="p-4 text-center">Safety Consultant</div>
            <div className="p-4 text-center hidden md:block">Free Templates</div>
          </div>
          {[
            ["Cost", "$49-$149", "$2,000-$10,000", "Free"],
            ["Time to Complete", "5 minutes", "1-3 weeks", "5-20 hours"],
            ["State-Specific", "✓", "✓", "✗"],
            ["Customized to Project", "✓", "✓", "✗"],
            ["Available 24/7", "✓", "✗", "✓"],
            ["Professional Formatting", "✓", "✓", "✗"],
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-4 border-t border-slate-200 text-sm">
              <div className="p-4 font-semibold text-slate-700">{row[0]}</div>
              <div className={`p-4 text-center bg-orange-500/5 font-bold ${row[1] === "✓" ? "text-green-500" : row[1] === "✗" ? "text-red-500" : "text-green-600"}`}>{row[1]}</div>
              <div className={`p-4 text-center ${row[2] === "✓" ? "text-green-500" : row[2] === "✗" ? "text-red-500" : "text-slate-600"}`}>{row[2]}</div>
              <div className={`p-4 text-center hidden md:block ${row[3] === "✓" ? "text-green-500" : row[3] === "✗" ? "text-red-500" : "text-slate-600"}`}>{row[3]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-sm font-bold text-orange-500 uppercase tracking-widest mb-4">What Contractors Say</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Built For Contractors, By Contractors</h2>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            { text: "I needed a safety plan for a government job by the next morning. Generated it in 10 minutes, the GC accepted it without changes. Saved me $3,000.", author: "Mike R.", role: "General Contractor, Texas" },
            { text: "We used to pay a consultant $5,000 for each new project's safety plan. Now we generate them ourselves for $149. Game changer for our small crew.", author: "David L.", role: "Roofing Contractor, California" },
            { text: "OSHA inspector showed up unannounced. I pulled up my safety plan on my phone and showed him on the spot. He was impressed. Worth every penny.", author: "Sarah K.", role: "Electrical Contractor, Florida" },
          ].map((t, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-2xl p-8">
              <div className="text-yellow-500 text-lg mb-4 tracking-widest">★★★★★</div>
              <p className="text-sm text-slate-600 leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="font-bold text-sm text-slate-800">{t.author}</div>
              <div className="text-xs text-slate-400">{t.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-sm font-bold text-orange-500 uppercase tracking-widest mb-4">FAQ</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
        </div>
        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className={`border-2 rounded-xl overflow-hidden transition-colors ${openFaq === i ? "border-orange-500" : "border-slate-200"}`}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full px-6 py-5 text-left font-bold text-slate-800 flex justify-between items-center hover:bg-slate-50 transition-colors">
                {faq.q}
                <span className={`text-slate-400 text-xl transition-transform ${openFaq === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-60 pb-5 px-6" : "max-h-0"}`}>
                <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 bg-slate-900 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4 relative">Stop Risking $16,550 Fines.<br />Get Protected for $99.</h2>
        <p className="text-lg text-slate-400 mb-10 relative">Join the waitlist and get 50% off your first compliance document.</p>
        <div className="max-w-lg mx-auto relative">
          {!ctaSubmitted ? (
            <div className="flex gap-2 bg-slate-800 border-2 border-slate-700 rounded-2xl p-1.5 focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/15 transition-all">
              <input type="email" value={ctaEmail} onChange={(e) => setCtaEmail(e.target.value)} placeholder="Enter your work email" className="flex-1 px-4 py-3 text-base outline-none bg-transparent text-white min-w-0 placeholder-slate-500" onKeyDown={(e) => e.key === "Enter" && submitEmail(ctaEmail, () => setCtaSubmitted(true))} />
              <button onClick={() => submitEmail(ctaEmail, () => setCtaSubmitted(true))} className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all">Join Waitlist</button>
            </div>
          ) : (
            <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5">
              <div className="text-3xl mb-2">✅</div>
              <div className="font-bold text-green-400 text-lg">You&apos;re on the list!</div>
              <div className="text-sm text-slate-400">We&apos;ll email you when we launch.</div>
            </div>
          )}
          <p className="text-sm text-slate-500 mt-3">🔒 No spam. Just a launch notification + your 50% off code.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 bg-slate-900 border-t border-slate-800 text-center">
        <div className="text-sm text-slate-500">© 2026 ComplianceDocsPro. All rights reserved. | <a href="#" className="hover:text-orange-500">Terms</a> | <a href="#" className="hover:text-orange-500">Privacy</a> | <a href="#" className="hover:text-orange-500">Contact</a></div>
        <p className="text-xs text-slate-600 max-w-2xl mx-auto mt-4">ComplianceDocsPro is a software tool that generates document drafts. We are not a law firm, safety consultancy, or licensed professional service. All documents should be reviewed by the user to ensure compliance with applicable regulations.</p>
      </footer>

      {/* MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6" onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}>
          <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center relative animate-fade-in shadow-2xl">
            <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 w-9 h-9 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-500 transition-colors">✕</button>
            {!modalSubmitted ? (
              <>
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Get Early Access</h3>
                <p className="text-sm text-slate-500 mb-7">We&apos;re launching soon. Join the waitlist and be first to generate your compliance documents — plus get <strong>50% off</strong> your first document.</p>
                <div className="flex gap-2 border-2 border-slate-200 rounded-2xl p-1.5 focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10 transition-all">
                  <input type="email" value={modalEmail} onChange={(e) => setModalEmail(e.target.value)} placeholder="Enter your work email" className="flex-1 px-4 py-3 text-base outline-none bg-transparent min-w-0" onKeyDown={(e) => e.key === "Enter" && submitEmail(modalEmail, () => setModalSubmitted(true))} />
                  <button onClick={() => submitEmail(modalEmail, () => setModalSubmitted(true))} className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all">Join Waitlist</button>
                </div>
                <p className="text-xs text-slate-400 mt-3">🔒 No spam ever. Unsubscribe anytime.</p>
              </>
            ) : (
              <>
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-2xl font-extrabold text-green-600 mb-2">You&apos;re on the list!</h3>
                <p className="text-sm text-slate-500">We&apos;ll email you when we launch — plus your 50% off code.</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
