import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { X, CheckCircle, PencilLine, DownloadSimple, User, Briefcase, IdentificationCard } from "@phosphor-icons/react";
import { MyResumePDF } from "./pdfGenerator";

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  data: any;
}

export default function ResumePreviewModal({ isOpen, onClose, onConfirm, data }: PreviewModalProps) {
  if (!isOpen) return null;

  const fileName = `${data.profile?.fullName?.replace(/\s+/g, '_') || 'My_Resume'}.pdf`;

  return (
    <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-md flex items-center justify-center z-100 p-0 sm:p-4 md:p-8">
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
              <p className="text-slate-500 text-[10px] sm:text-xs uppercase tracking-wider font-bold">Review your details before finalizing</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-400 hover:text-slate-600 active:scale-90"
          >
            <X size={26} weight="bold" />
          </button>
        </div>

        {/* Rendering Area */}
        <div className="flex-1 bg-slate-100 p-0 sm:p-6 md:p-8 overflow-y-auto flex flex-col items-center relative">
          
          {/* Desktop: PDF Viewer */}
          <div className="hidden md:block h-full w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl border border-slate-200 bg-white">
            <PDFViewer width="100%" height="100%" className="border-none" showToolbar={false}>
              <MyResumePDF data={data} />
            </PDFViewer>
          </div>

          {/* Mobile Visual HTML Preview (Fix for PDFViewer on Mobile) */}
          <div className="md:hidden w-full max-w-md mx-auto bg-white min-h-screen shadow-lg p-6 flex flex-col gap-6">
            <div className="border-l-4 border-blue-600 pl-4 mb-4">
               <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
                 {data.profile?.fullName || "Your Full Name"}
               </h1>
               <p className="text-blue-600 font-bold text-sm tracking-wide">
                 {data.profile?.jobTitle || "Professional Title"}
               </p>
            </div>

            <section className="space-y-2">
               <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                 <User size={14} weight="bold"/> Profile Summary
               </div>
               <p className="text-slate-600 text-sm leading-relaxed">
                 {data.profile?.summary || "No summary provided yet."}
               </p>
            </section>

            <section className="space-y-4">
                <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                  <Briefcase size={14} weight="bold"/> Quick Verification
                </div>
                <div className="grid grid-cols-1 gap-3">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 block font-bold">Email</span>
                        <span className="text-sm font-bold text-slate-700">{data.profile?.email || "—"}</span>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 block font-bold">Phone</span>
                        <span className="text-sm font-bold text-slate-700">{data.profile?.phoneNumber || "—"}</span>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 block font-bold">Location</span>
                        <span className="text-sm font-bold text-slate-700">{data.profile?.location || "—"}</span>
                    </div>
                </div>
            </section>

            <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-2xl text-center">
                <p className="text-blue-600 text-xs font-bold leading-relaxed">
                  The PDF layout will be generated professionally with all your sections including education and experience.
                </p>
            </div>
          </div>
        </div>

        {/* Bottom Actions Section (Sticky on Mobile) */}
        <div className="px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-between items-center bg-white shadow-[0_-10px_20px_rgba(0,0,0,0.02)] shrink-0">
          <p className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-black hidden lg:block">
            Professional Resume Builder • Review Mode
          </p>

          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            {/* Edit Details Button */}
            <button
              onClick={onClose}
              className="px-6 py-3 border-2 border-slate-100 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-sm active:scale-95"
            >
              <PencilLine size={18} weight="bold" /> Edit Details
            </button>

            {/* Download Button */}
            <PDFDownloadLink
              document={<MyResumePDF data={data} />}
              fileName={fileName}
              className="px-6 py-3 bg-emerald-50 text-emerald-700 rounded-2xl font-bold hover:bg-emerald-100 transition-all flex items-center justify-center gap-2 text-sm border-2 border-emerald-100 active:scale-95"
            >
              {({ loading }) => (
                <>
                  <DownloadSimple size={18} weight="bold" />
                  {loading ? 'Generating...' : 'Download PDF'}
                </>
              )}
            </PDFDownloadLink>

            {/* Confirm & Save Button */}
            <button
              onClick={onConfirm}
              className="px-8 py-3 bg-black text-white rounded-2xl font-bold hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-2 text-sm active:scale-95"
            >
              <CheckCircle size={18} weight="bold" /> Save & Finish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}