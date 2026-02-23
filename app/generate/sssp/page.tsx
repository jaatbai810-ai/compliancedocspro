"use client";
import { useState, useEffect } from "react";

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"
];

const HAZARDS = [
  "Falls from height","Electrical hazards","Confined spaces","Excavation/trenching","Heavy equipment/machinery","Hazardous materials/chemicals","Welding/hot work","Scaffolding","Crane operations","Noise exposure","Silica dust","Lead exposure","Asbestos","Fire hazards","Struck-by hazards","Caught-in/between hazards"
];

const PPE = [
  "Hard hat","Safety glasses/goggles","High-visibility vest","Steel-toe boots","Gloves","Hearing protection","Respirator/dust mask","Fall protection harness","Face shield","Protective clothing"
];

const WORK_TYPES = [
  "General contracting","Roofing","Electrical","Plumbing","HVAC","Concrete/masonry","Steel erection","Demolition","Excavation/grading","Painting","Flooring","Framing/carpentry","Welding/fabrication","Landscaping","Road/highway construction","Other"
];

export default function SSSPGenerator() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedDoc, setGeneratedDoc] = useState("");
  const [canceled, setCanceled] = useState(false);

  const [form, setForm] = useState({
    companyName: "", companyAddress: "", state: "",
    projectName: "", projectLocation: "", projectType: "Commercial",
    scopeOfWork: [] as string[], numEmployees: "", startDate: "", endDate: "",
    safetyCoordinator: "", safetyCoordinatorPhone: "", primeContractor: "",
    hazards: [] as string[], ppe: [] as string[],
    emergencyContact: "", emergencyPhone: "", nearestHospital: "",
  });

  const totalSteps = 4;

  useEffect(() => {
    // Check if user came back from canceled payment
    const params = new URLSearchParams(window.location.search);
    if (params.get("canceled") === "true") {
      setCanceled(true);
      // Restore form data if available
      const storedForm = localStorage.getItem("sssp_form_data");
      const storedDoc = localStorage.getItem("sssp_generated_doc");
      if (storedForm) setForm(JSON.parse(storedForm));
      if (storedDoc) setGeneratedDoc(storedDoc);
    }
  }, []);

  const updateField = (field: string, value: string) => { setForm((prev) => ({ ...prev, [field]: value })); };
  const toggleArrayField = (field: string, value: string) => {
    setForm((prev) => {
      const arr = prev[field as keyof typeof prev] as string[];
      return { ...prev, [field]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value] };
    });
  };

  const canProceed = () => {
    switch (step) {
      case 1: return form.companyName && form.state && form.companyAddress;
      case 2: return form.projectName && form.projectLocation && form.numEmployees;
      case 3: return form.hazards.length > 0 && form.ppe.length > 0;
      case 4: return form.safetyCoordinator && form.emergencyPhone;
      default: return true;
    }
  };

  const generateDocument = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "sssp", data: form }),
      });
      const result = await res.json();
      if (result.error) {
        setError(result.error);
      } else {
        setGeneratedDoc(result.document);
        // Store data for after payment
        localStorage.setItem("sssp_form_data", JSON.stringify(form));
        localStorage.setItem("sssp_generated_doc", result.document);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const handlePayment = async () => {
    setPaymentLoading(true);
    setError("");
    try {
      // Make sure data is stored before redirect
      localStorage.setItem("sssp_form_data", JSON.stringify(form));
      localStorage.setItem("sssp_generated_doc", generatedDoc);

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentType: "sssp",
          companyName: form.companyName,
          projectName: form.projectName,
        }),
      });
      const result = await res.json();
      if (result.url) {
        window.location.href = result.url;
      } else {
        setError(result.error || "Payment setup failed. Please try again.");
        setPaymentLoading(false);
      }
    } catch {
      setError("Payment setup failed. Please try again.");
      setPaymentLoading(false);
    }
  };

  // GENERATED DOCUMENT VIEW — PAY TO DOWNLOAD
  if (generatedDoc) {
    return (
      <div className="min-h-screen bg-slate-50">
        <nav className="bg-white border-b border-slate-200 px-6 py-3">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <a href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center text-white font-extrabold text-lg">C</div>
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">Compliance<span className="text-orange-500">Docs</span>Pro</span>
            </a>
          </div>
        </nav>
        <div className="max-w-3xl mx-auto px-6 py-12">
          {/* CANCELED PAYMENT NOTICE */}
          {canceled && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 text-center">
              <p className="text-yellow-700 font-medium">Payment was canceled. Your document is still ready — click below to complete your purchase.</p>
            </div>
          )}

          {/* SUCCESS BANNER */}
          <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-6 mb-8 text-center">
            <div className="text-4xl mb-3">✅</div>
            <h2 className="text-2xl font-extrabold text-green-600 mb-2">Your Safety Plan Is Ready!</h2>
            <p className="text-slate-500">Your {form.hazards.length}-hazard, {form.state}-specific SSSP has been generated. Complete your purchase to download the professional PDF.</p>
          </div>

          {/* WHAT YOU GET CARD */}
          <div className="bg-white border-2 border-slate-200 rounded-2xl p-8 mb-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Your Document Includes:</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { icon: "📄", title: "Professional Cover Page", desc: "Company branded" },
                { icon: "📋", title: "15+ Sections", desc: "Comprehensive plan" },
                { icon: "⚖️", title: "OSHA Compliant", desc: "29 CFR references" },
                { icon: "🏗️", title: `${form.hazards.length} Hazard Controls`, desc: "Site-specific measures" },
                { icon: "🦺", title: `${form.ppe.length} PPE Requirements`, desc: "Detailed specifications" },
                { icon: "🏥", title: "Emergency Procedures", desc: "Response protocols" },
                { icon: "📍", title: `${form.state} Requirements`, desc: "State-specific rules" },
                { icon: "✍️", title: "Signature Page", desc: "Ready for sign-off" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <div className="text-sm font-bold text-slate-800">{item.title}</div>
                    <div className="text-xs text-slate-400">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* DOCUMENT PREVIEW (blurred/limited) */}
            <div className="relative">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 max-h-40 overflow-hidden">
                <p className="text-xs text-slate-400 font-mono leading-relaxed">
                  {generatedDoc.substring(0, 500)}...
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/80 to-slate-50 rounded-xl flex items-end justify-center pb-4">
                <span className="text-sm font-semibold text-slate-400">🔒 Complete purchase to access full document</span>
              </div>
            </div>
          </div>

          {/* PRICING + PAY BUTTON */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-800 rounded-2xl p-8 text-center text-white">
            <div className="mb-2">
              <span className="text-slate-400 line-through text-lg">$2,000+</span>
              <span className="text-slate-400 ml-2 text-sm">safety consultant</span>
            </div>
            <div className="text-5xl font-extrabold mb-1">$149</div>
            <p className="text-slate-400 text-sm mb-6">One-time payment · Instant download · No subscription</p>

            <button
              onClick={handlePayment}
              disabled={paymentLoading}
              className="w-full max-w-md mx-auto flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-400 text-white px-8 py-5 rounded-xl font-bold text-xl transition-all shadow-lg shadow-orange-500/25 hover:-translate-y-0.5 disabled:hover:translate-y-0"
            >
              {paymentLoading ? (
                <span className="flex items-center gap-3">
                  <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  Redirecting to payment...
                </span>
              ) : (
                <>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  Download PDF — $149
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-4 mt-5 text-xs text-slate-400">
              <span>🔒 Secure checkout via Stripe</span>
              <span>💳 All major cards accepted</span>
            </div>
          </div>

          {/* TRUST SIGNALS */}
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            {[
              { icon: "⚡", title: "Instant Download", desc: "PDF ready immediately" },
              { icon: "🔄", title: "Satisfaction Guarantee", desc: "Contact us for support" },
              { icon: "🛡️", title: "Secure Payment", desc: "256-bit SSL encryption" },
            ].map((item) => (
              <div key={item.title} className="p-3">
                <div className="text-2xl mb-1">{item.icon}</div>
                <div className="text-xs font-bold text-slate-700">{item.title}</div>
                <div className="text-xs text-slate-400">{item.desc}</div>
              </div>
            ))}
          </div>

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 text-center">{error}</div>
          )}

          <div className="mt-8 text-center">
            <button onClick={() => { setGeneratedDoc(""); setStep(1); setCanceled(false); }} className="text-slate-400 hover:text-slate-600 text-sm font-medium">← Start over</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center text-white font-extrabold text-lg">C</div>
            <span className="text-xl font-extrabold text-slate-900 tracking-tight">Compliance<span className="text-orange-500">Docs</span>Pro</span>
          </a>
          <div className="text-sm text-slate-400 font-medium">Site-Specific Safety Plan</div>
        </div>
      </nav>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">🏗️ Site-Specific Safety Plan (SSSP)</div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">Generate Your Safety Plan</h1>
          <p className="text-slate-500">Answer a few questions about your project. Takes about 5 minutes.</p>
        </div>
        <div className="mb-10">
          <div className="flex justify-between text-sm font-semibold text-slate-400 mb-2">
            <span className={step >= 1 ? "text-orange-500" : ""}>Company Info</span>
            <span className={step >= 2 ? "text-orange-500" : ""}>Project Details</span>
            <span className={step >= 3 ? "text-orange-500" : ""}>Hazards & PPE</span>
            <span className={step >= 4 ? "text-orange-500" : ""}>Safety & Emergency</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500 rounded-full transition-all duration-500" style={{ width: `${(step / totalSteps) * 100}%` }} />
          </div>
          <div className="text-right text-xs text-slate-400 mt-1">Step {step} of {totalSteps}</div>
        </div>
        <div className="bg-white border-2 border-slate-200 rounded-2xl p-8">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 mb-1">Company Information</h2>
              <p className="text-sm text-slate-400 mb-4">Tell us about your company.</p>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Company Name *</label><input type="text" value={form.companyName} onChange={(e) => updateField("companyName", e.target.value)} placeholder="e.g. Smith Construction LLC" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Company Address *</label><input type="text" value={form.companyAddress} onChange={(e) => updateField("companyAddress", e.target.value)} placeholder="e.g. 123 Main St, Houston, TX 77001" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">State of Operation *</label><select value={form.state} onChange={(e) => updateField("state", e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all bg-white"><option value="">Select your state</option>{US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 mb-1">Project Details</h2>
              <p className="text-sm text-slate-400 mb-4">Tell us about the specific project this safety plan is for.</p>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Project Name *</label><input type="text" value={form.projectName} onChange={(e) => updateField("projectName", e.target.value)} placeholder="e.g. Downtown Office Renovation" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Project Location *</label><input type="text" value={form.projectLocation} onChange={(e) => updateField("projectLocation", e.target.value)} placeholder="e.g. 456 Commerce Ave, Dallas, TX" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Project Type</label><select value={form.projectType} onChange={(e) => updateField("projectType", e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all bg-white">{["Commercial","Residential","Industrial","Government/Public","Infrastructure"].map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-2">Scope of Work (select all that apply)</label><div className="grid grid-cols-2 gap-2">{WORK_TYPES.map((w) => (<button key={w} type="button" onClick={() => toggleArrayField("scopeOfWork", w)} className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-all ${form.scopeOfWork.includes(w) ? "bg-orange-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{w}</button>))}</div></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Number of Employees on Site *</label><input type="number" value={form.numEmployees} onChange={(e) => updateField("numEmployees", e.target.value)} placeholder="e.g. 15" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
                <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Prime Contractor (if sub)</label><input type="text" value={form.primeContractor} onChange={(e) => updateField("primeContractor", e.target.value)} placeholder="e.g. Turner Construction" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Project Start Date</label><input type="date" value={form.startDate} onChange={(e) => updateField("startDate", e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
                <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Project End Date</label><input type="date" value={form.endDate} onChange={(e) => updateField("endDate", e.target.value)} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 mb-1">Hazards & PPE</h2>
              <p className="text-sm text-slate-400 mb-4">Select all hazards present on your job site and required PPE.</p>
              <div><label className="block text-sm font-semibold text-slate-700 mb-2">Job Site Hazards * (select all that apply)</label><div className="grid grid-cols-2 gap-2">{HAZARDS.map((h) => (<button key={h} type="button" onClick={() => toggleArrayField("hazards", h)} className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-all ${form.hazards.includes(h) ? "bg-red-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{h}</button>))}</div></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-2">Required PPE * (select all that apply)</label><div className="grid grid-cols-2 gap-2">{PPE.map((p) => (<button key={p} type="button" onClick={() => toggleArrayField("ppe", p)} className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-all ${form.ppe.includes(p) ? "bg-blue-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{p}</button>))}</div></div>
            </div>
          )}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 mb-1">Safety & Emergency Information</h2>
              <p className="text-sm text-slate-400 mb-4">Final step — emergency contacts and safety coordinator details.</p>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Safety Coordinator / Manager Name *</label><input type="text" value={form.safetyCoordinator} onChange={(e) => updateField("safetyCoordinator", e.target.value)} placeholder="e.g. John Smith" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Safety Coordinator Phone</label><input type="tel" value={form.safetyCoordinatorPhone} onChange={(e) => updateField("safetyCoordinatorPhone", e.target.value)} placeholder="e.g. (555) 123-4567" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Emergency Contact Person</label><input type="text" value={form.emergencyContact} onChange={(e) => updateField("emergencyContact", e.target.value)} placeholder="e.g. Jane Smith" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Emergency Phone Number *</label><input type="tel" value={form.emergencyPhone} onChange={(e) => updateField("emergencyPhone", e.target.value)} placeholder="e.g. (555) 987-6543" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
              <div><label className="block text-sm font-semibold text-slate-700 mb-1.5">Nearest Hospital / Medical Facility</label><input type="text" value={form.nearestHospital} onChange={(e) => updateField("nearestHospital", e.target.value)} placeholder="e.g. Memorial Hermann Hospital, 5 miles east" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all" /></div>
            </div>
          )}
          {error && (<div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">{error}</div>)}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-200">
            {step > 1 ? (<button onClick={() => setStep(step - 1)} className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-all">← Back</button>) : (<a href="/" className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-all">← Home</a>)}
            {step < totalSteps ? (
              <button onClick={() => canProceed() && setStep(step + 1)} disabled={!canProceed()} className={`px-8 py-3 rounded-xl font-bold transition-all ${canProceed() ? "bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/25" : "bg-slate-200 text-slate-400 cursor-not-allowed"}`}>Next Step →</button>
            ) : (
              <button onClick={generateDocument} disabled={!canProceed() || loading} className={`px-8 py-3 rounded-xl font-bold transition-all ${canProceed() && !loading ? "bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/25" : "bg-slate-200 text-slate-400 cursor-not-allowed"}`}>
                {loading ? (<span className="flex items-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Generating (~30 sec)...</span>) : "Generate My Safety Plan ✨"}
              </button>
            )}
          </div>
        </div>
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-6 flex-wrap text-sm text-slate-400">
            <span>🔒 Your data is secure</span><span>⚡ Takes ~30 seconds</span><span>📄 OSHA compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
