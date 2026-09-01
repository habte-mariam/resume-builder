"use client";

import { useEffect, useState } from "react";
import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";
import { X, CheckCircle, PencilLine, DownloadSimple, IdentificationCard } from "@phosphor-icons/react";
import { MyResumePDF } from "./pdfGenerator";
import ClassicTemplate from "./ClassicTemplate";
// 1. Missing component import added
import CompactModernTemplate from "./CompactModernTemplate";
import JhonyKillerTemplate from "./JhonyKillerTemplate"; 

interface ResumeData {
  profile?: {
    fullName?: string;
  };
  templateId?: string;
  [key: string]: unknown;
}

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  data: ResumeData;
}

export default function ResumePreviewModal({ isOpen, onClose, onConfirm, data }: PreviewModalProps) {
  // SSR Hydration check for client-side PDF rendering
  // የ client-side rendering ማረጋገጫ
  const [isClient, setIsClient] = useState<boolean>(false);

  useEffect(() => {
    // Set client-side flag for hydration
    const timer = setTimeout(() => {
      setIsClient(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Close modal on Escape key press / በ Escape ቁልፍ Modal መዝጋት
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const fileName = `${data?.profile?.fullName?.trim().replace(/\s+/g, "_") || "My_Resume"}.pdf`;
  const templateId = data?.templateId || "jhony-killer";

  // Select HTML Preview Template / የ HTML Preview መምረጫ
  const renderHTMLTemplate = () => {
    switch (templateId) {
      case "classic-clean":
        return <ClassicTemplate data={data} />;
      case "compact-modern":
        return <CompactModernTemplate data={data} />;
      case "jhony-killer":
      default:
        return <JhonyKillerTemplate data={data} />;
    }
  };

  // Select PDF Document Template / የ PDF Document መምረጫ
  const renderPDFDocument = () => {
    // If you have unique PDF components for each template, handle them here:
    // እንደየ template type የተለያየ PDF Generator ካሎት እዚህ ላይ መለየት ይችላሉ:
    switch (templateId) {
      case "jhony-killer":
      case "classic-clean":
      case "compact-modern":
      default:
        return <MyResumePDF data={data} />;
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-md flex items-center justify-center z-50 p-0 sm:p-4 md:p-8">
      {/* Modal Container */}
      <div className="bg-white rounded-none sm:rounded-3xl w-full max-w-6xl h-full sm:h-[95vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">

        {/* Header Section */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-xl text-blue-600 hidden xs:block">
              <IdentificationCard size={24} weight="fill" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">Resume Preview</h2>
              <p className="text-slate-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold">
                Selected Template: <span className="text-blue-600">{templateId}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close preview"
            className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-400 hover:text-slate-600 active:scale-90 cursor-pointer"
          >
            <X size={26} weight="bold" />
          </button>
        </div>

        {/* Rendering Area */}
        <div className="flex-1 bg-slate-100 p-0 sm:p-6 md:p-8 overflow-y-auto flex flex-col items-center relative">

          {/* Desktop PDF Viewer */}
          <div className="hidden md:block h-full w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl border border-slate-200 bg-white">
            {isClient && (
              <PDFViewer width="100%" height="100%" className="border-none" showToolbar={false}>
                {renderPDFDocument()}
              </PDFViewer>
            )}
          </div>

          {/* Mobile HTML Preview */}
          <div className="md:hidden w-full max-w-md mx-auto bg-white min-h-screen shadow-lg p-4 flex flex-col gap-6 overflow-y-auto">
            {renderHTMLTemplate()}
          </div>
        </div>

        {/* Bottom Actions Section */}
        <div className="px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-between items-center bg-white shadow-[0_-10px_20px_rgba(0,0,0,0.02)] shrink-0">
          <p className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-black hidden lg:block">
            Professional Resume Builder • Review Mode
          </p>

          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            {/* Edit Details */}
            <button
              onClick={onClose}
              className="px-6 py-3 border-2 border-slate-100 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-sm active:scale-95 cursor-pointer"
            >
              <PencilLine size={18} weight="bold" /> Edit Details
            </button>

            {/* Download PDF */}
            {isClient && (
              <PDFDownloadLink
                document={renderPDFDocument()}
                fileName={fileName}
                className="px-6 py-3 bg-emerald-50 text-emerald-700 rounded-2xl font-bold hover:bg-emerald-100 transition-all flex items-center justify-center gap-2 text-sm border-2 border-emerald-100 active:scale-95 cursor-pointer"
              >
                {({ loading }) => (
                  <>
                    <DownloadSimple size={18} weight="bold" />
                    {loading ? "Generating..." : "Download PDF"}
                  </>
                )}
              </PDFDownloadLink>
            )}

            {/* Confirm & Save */}
            <button
              onClick={onConfirm}
              className="px-8 py-3 bg-black text-white rounded-2xl font-bold hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-2 text-sm active:scale-95 cursor-pointer"
            >
              <CheckCircle size={18} weight="bold" /> Save & Finish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}