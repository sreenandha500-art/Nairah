import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { PolicyContent } from '../types/store';

interface PolicyModalProps {
  policy: PolicyContent | null;
  onClose: () => void;
}

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!policy) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [policy, onClose]);

  if (!policy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
    >
      <button
        type="button"
        aria-label="Close policy dialog"
        onClick={onClose}
        className="fixed inset-0 bg-[#1E1B18]/45 backdrop-blur-[2px]"
      />

      <div className="relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#E5DEC9] bg-[#FAF7F2] p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DEC9] pb-4">
          <div>
            <p className="text-xs text-[#4A5D4E]">{policy.effectiveNote}</p>
            <h2
              id="policy-modal-title"
              className="mt-1 font-display text-2xl font-medium text-[#1E1B18]"
            >
              {policy.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#1E1B18] transition-colors hover:bg-[#F3EEE5]"
          >
            <X className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#5C554D]">{policy.summary}</p>

        <div className="mt-6 space-y-6">
          {policy.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="text-sm font-medium text-[#1E1B18]">{section.heading}</h3>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#5C554D]">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span aria-hidden="true" className="text-[#4A5D4E]">
                      ·
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end border-t border-[#E5DEC9] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center rounded-sm bg-[#4A5D4E] px-5 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#3B4B3E]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
