import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { BlogArticle, ProjectItem } from '../data/portfolioData';
import { isSafeExternalUrl } from '../utils/portfolioLogic';

interface DetailModalProps {
  project: ProjectItem | null;
  article: BlogArticle | null;
  onClose: () => void;
}

export function DetailModal({ project, article, onClose }: DetailModalProps) {
  const isOpen = Boolean(project || article);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-2xl border border-[#E5E2D9] dark:border-white/15 bg-[#FFFFFF] dark:bg-[#11151E] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E2D9] dark:border-white/15 text-[#4E5566] dark:text-[#A4AEBF] hover:text-[#111318] dark:hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {project && (
          <div>
            <p className="text-xs font-medium text-[#9A6B16] dark:text-[#E5B95C]">
              {project.type} <span aria-hidden="true">·</span> {project.category} <span aria-hidden="true">·</span> {project.period}
            </p>
            <h3
              id="detail-modal-title"
              className="mt-2 pr-10 text-2xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]"
            >
              {project.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#3D4352] dark:text-[#C9CFD9]">
              {project.summary}
            </p>

            <h4 className="mt-6 text-sm font-semibold text-[#111318] dark:text-[#F4F5F7]">
              Key Engineering Contributions
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4E5566] dark:text-[#AEB7C7] leading-relaxed">
              {project.details.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="text-[#9A6B16] dark:text-[#E5B95C] select-none" aria-hidden="true">—</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-[#E5E2D9] dark:border-white/10">
              <p className="text-xs font-medium text-[#5A6070] dark:text-[#8E98A8] mb-1">
                Technologies &amp; Methods
              </p>
              <p className="text-sm text-[#111318] dark:text-[#F4F5F7]">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>
        )}

        {article && (
          <div>
            <p className="text-xs font-medium text-[#9A6B16] dark:text-[#E5B95C]">
              {article.category} <span aria-hidden="true">·</span> {article.date} <span aria-hidden="true">·</span> {article.readTime}
            </p>
            <h3
              id="detail-modal-title"
              className="mt-2 pr-10 text-2xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]"
            >
              {article.title}
            </h3>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#3D4352] dark:text-[#C9CFD9]">
              {article.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {article.externalUrl && isSafeExternalUrl(article.externalUrl) && (
              <div className="mt-7 pt-5 border-t border-[#E5E2D9] dark:border-white/10">
                <a
                  href={article.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-[#6BA0FF] hover:underline"
                >
                  <span>{article.externalLabel || 'Read More'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
