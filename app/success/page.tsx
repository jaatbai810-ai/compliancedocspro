"use client";
import { useState, useEffect } from "react";
import { generateSSSPPdf } from "@/lib/generatePdf";

export default function SuccessPage() {
  const [downloadReady, setDownloadReady] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<Record<string, string | string[]> | null>(null);
  const [documentContent, setDocumentContent] = useState("");

  useEffect(() => {
    // Retrieve stored data from localStorage
    const storedForm = localStorage.getItem("sssp_form_data");
    const storedDoc = localStorage.getItem("sssp_generated_doc");

    if (storedForm && storedDoc) {
      setFormData(JSON.parse(storedForm));
      setDocumentContent(storedDoc);
      setDownloadReady(true);
    } else {
      setError("No document found. Please generate your document again.");
    }
  }, []);

  const handleDownload = () => {
    if (!formData || !documentContent) return;

    generateSSSPPdf({
      companyName: formData.companyName as string,
      companyAddress: formData.companyAddress as string,
      state: formData.state as string,
      projectName: formData.projectName as string,
      projectLocation: formData.projectLocation as string,
      projectType: formData.projectType as string,
      safetyCoordinator: formData.safetyCoordinator as string,
      safetyCoordinatorPhone: (formData.safetyCoordinatorPhone as string) || "N/A",
      emergencyPhone: formData.emergencyPhone as string,
      documentContent: documentContent,
    });

    setDownloaded(true);

    // Clean up localStorage
    localStorage.removeItem("sssp_form_data");
    localStorage.removeItem("sssp_generated_doc");
  };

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

      <div className="max-w-2xl mx-auto px-6 py-20">
        {error ? (
          <div className="text-center">
            <div className="text-5xl mb-6">⚠️</div>
            <h1 className="text-2xl font-extrabold text-slate-900 mb-3">Something Went Wrong</h1>
            <p className="text-slate-500 mb-8">{error}</p>
            <a href="/generate/sssp" className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all">Generate Again</a>
          </div>
        ) : downloadReady ? (
          <div className="text-center">
            <div className="text-5xl mb-6">✅</div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-3">Payment Successful!</h1>
            <p className="text-slate-500 mb-4">Thank you for your purchase. Your professional Site-Specific Safety Plan is ready.</p>
            
            {/* Document info card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-8 text-left max-w-md mx-auto">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-red-500" fill="currentColor" viewBox="0 0 24 24"><path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20M10.92,12.31C10.68,11.54 10.15,9.08 11.55,9.04C12.95,9 12.03,12.16 12.03,12.16C12.03,12.16 13.89,15.28 14.76,15.54C15.63,15.81 17.47,15.04 17.47,15.91C17.47,16.78 15.1,16.22 13.65,14.87C13.65,14.87 11.44,15.56 10.32,16.17C9.2,16.78 8.04,18.54 7.37,17.76C6.7,16.97 8.58,16.22 9.75,14.87C9.75,14.87 10.48,13.22 10.92,12.31Z" /></svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Site-Specific Safety Plan</h3>
                  <p className="text-sm text-slate-500">{formData?.companyName} — {formData?.projectName}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                {[{icon:"📄",label:"Cover Page"},{icon:"📋",label:"15+ Sections"},{icon:"⚖️",label:"OSHA Compliant"},{icon:"✍️",label:"Signature Page"}].map((item) => (
                  <div key={item.label} className="bg-slate-50 rounded-lg p-2">
                    <div className="text-lg">{item.icon}</div>
                    <div className="text-xs font-semibold text-slate-600">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Download button */}
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-xl font-bold text-xl transition-all shadow-lg shadow-orange-500/25 hover:-translate-y-0.5"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Download Your PDF
            </button>

            {downloaded && (
              <div className="mt-6">
                <p className="text-green-600 font-semibold mb-4">✓ PDF downloaded! Check your Downloads folder.</p>
                <button onClick={handleDownload} className="text-orange-500 hover:text-orange-600 font-semibold text-sm underline">Download again</button>
              </div>
            )}

            <div className="mt-10 p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-700">
              <strong>Important:</strong> This document is a professionally generated draft. Please review all content and customize as needed for your specific job site conditions before implementation.
            </div>

            <div className="mt-8">
              <a href="/" className="text-slate-400 hover:text-slate-600 text-sm font-medium">← Back to ComplianceDocsPro</a>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="animate-spin h-10 w-10 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-6"></div>
            <h1 className="text-xl font-bold text-slate-700">Loading your document...</h1>
          </div>
        )}
      </div>
    </div>
  );
}
