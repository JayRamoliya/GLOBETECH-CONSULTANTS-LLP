import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, MapPin, X } from 'lucide-react';
import type { InsightItem, ProjectItem, ServiceItem } from '../data/siteContent';
import { SafeImage } from './SafeImage';

export type PreviewPayload =
  | { type: 'service'; data: ServiceItem }
  | { type: 'project'; data: ProjectItem }
  | { type: 'insight'; data: InsightItem }
  | { type: 'futurePage'; pageName: string }
  | null;

interface PreviewModalProps {
  payload: PreviewPayload;
  onClose: () => void;
  onOpenInquiry: (subject?: string) => void;
}

export function PreviewModal({ payload, onClose, onOpenInquiry }: PreviewModalProps) {
  useEffect(() => {
    if (!payload) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [payload, onClose]);

  if (!payload) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07172F]/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#0869C8] to-[#36A82B]"
        />

        <div className="flex items-start justify-between gap-4 px-6 sm:px-7 pt-5 pb-4 border-b border-slate-100">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#36A82B] uppercase">
              {payload.type === 'service' && `Practice Area ${payload.data.number}`}
              {payload.type === 'project' && payload.data.category}
              {payload.type === 'insight' && payload.data.category}
              {payload.type === 'futurePage' && 'Planned Inner Page'}
            </p>
            <h2
              id="preview-modal-title"
              className="mt-1 font-heading text-xl font-bold text-[#07172F] leading-snug"
            >
              {payload.type === 'service' && payload.data.title}
              {payload.type === 'project' && payload.data.name}
              {payload.type === 'insight' && payload.data.title}
              {payload.type === 'futurePage' && payload.pageName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview dialog"
            className="w-10 h-10 rounded-lg text-slate-500 hover:text-[#07172F] hover:bg-slate-100 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 sm:px-7 py-6 space-y-5">
          {payload.type === 'service' && (
            <>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.72]">
                {payload.data.details}
              </p>
              <div className="rounded-xl bg-[#F5F8FC] border border-slate-200/80 p-5">
                <h3 className="font-heading text-sm font-semibold text-[#07172F] mb-3">
                  Editable Deliverable Placeholders
                </h3>
                <ul className="space-y-2.5">
                  {payload.data.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#36A82B] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {payload.type === 'project' && (
            <>
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-100">
                <SafeImage
                  src={payload.data.image}
                  alt={payload.data.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-[#0869C8]" aria-hidden="true" />
                <span>{payload.data.location}</span>
                <span aria-hidden="true">·</span>
                <span>{payload.data.scopePlaceholder}</span>
              </div>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.72]">
                {payload.data.description}
              </p>
            </>
          )}

          {payload.type === 'insight' && (
            <>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span>{payload.data.datePlaceholder}</span>
                <span aria-hidden="true">·</span>
                <span>{payload.data.readTimePlaceholder}</span>
              </div>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.72] font-medium">
                {payload.data.excerpt}
              </p>
              <p className="text-sm text-slate-600 leading-[1.72]">
                {payload.data.fullPlaceholderBody}
              </p>
            </>
          )}

          {payload.type === 'futurePage' && (
            <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.72]">
              The dedicated <span className="font-semibold text-[#07172F]">{payload.pageName}</span>{' '}
              section is scheduled as a future inner page once homepage approval and finalized
              corporate content are ready. In the meantime, you can reach the GLOBETECH CONSULTANTS
              LLP team directly using our inquiry form.
            </p>
          )}
        </div>

        <div className="px-6 sm:px-7 py-4 bg-[#F5F8FC] border-t border-slate-200/80 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              const inquirySubject =
                payload.type === 'service'
                  ? `Inquiry: ${payload.data.title}`
                  : payload.type === 'project'
                    ? `Project Inquiry: ${payload.data.name}`
                    : payload.type === 'insight'
                      ? `Discussion: ${payload.data.category}`
                      : `Inquiry regarding ${payload.pageName}`;
              onClose();
              onOpenInquiry(inquirySubject);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0869C8] hover:bg-[#0654A3] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Discuss With Our Team</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
