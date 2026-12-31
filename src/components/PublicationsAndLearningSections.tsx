import { ArrowUpRight, BookOpen } from 'lucide-react';
import {
  BLOG_ARTICLES,
  COURSES_DATA,
  PROFILE,
  RESEARCH_PAPERS,
  type BlogArticle,
} from '../data/portfolioData';
import { isSafeExternalUrl } from '../utils/portfolioLogic';

interface PublicationsAndLearningSectionsProps {
  onSelectArticle: (article: BlogArticle) => void;
}

export function PublicationsAndLearningSections({
  onSelectArticle,
}: PublicationsAndLearningSectionsProps) {
  return (
    <>
      {/* 07. Research Papers */}
      <section
        id="research-papers"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
      >
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
            07. Research Papers
          </h2>
          <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
            Three peer-reviewed publications spanning medical imaging, computer vision, and pattern recognition.
          </p>
        </div>

        <div className="divide-y divide-[#E5E2D9] dark:divide-white/10 border-y border-[#E5E2D9] dark:border-white/10">
          {RESEARCH_PAPERS.map((paper, index) => (
            <article
              key={paper.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs tabular-nums text-[#9A6B16] dark:text-[#E5B95C]">
                  Paper 0{index + 1} · {paper.date}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#111318] dark:text-[#F4F5F7]">
                  {paper.journalShort}
                </p>
                <p className="mt-0.5 text-xs text-[#5A6070] dark:text-[#8E98A8]">
                  {paper.issue} · ID: {paper.paperId}
                </p>
              </div>

              <div className="lg:col-span-7">
                <h3 className="text-lg sm:text-xl font-semibold text-[#111318] dark:text-[#F4F5F7] leading-snug">
                  {paper.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#5A6070] dark:text-[#8E98A8]">{paper.journal}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5566] dark:text-[#AEB7C7]">
                  {paper.abstract}
                </p>
                <p className="mt-3 text-xs text-[#5A6070] dark:text-[#8E98A8]">
                  {paper.keywords.join(' · ')}
                </p>
              </div>

              <div className="lg:col-span-2 flex lg:justify-end">
                {isSafeExternalUrl(paper.url) && (
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4D0C5] dark:border-white/15 bg-white dark:bg-[#11151E] px-4 py-2 text-xs font-semibold text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Read Paper</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 08. Blogs */}
      <section
        id="blogs"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
              08. Blogs
            </h2>
            <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
              Published articles directly from my Medium blog (@1032211306) — latest 10 posts from the Medium feed.
            </p>
          </div>

          {isSafeExternalUrl(PROFILE.medium) && (
            <a
              href={PROFILE.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4D0C5] dark:border-white/15 bg-white dark:bg-[#11151E] px-4 py-2 text-xs font-semibold text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors whitespace-nowrap shrink-0 w-fit"
            >
              <span>Visit Medium Blog</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="radiant-card flex flex-col justify-between rounded-2xl border border-[#E5DFCF] dark:border-white/10 bg-white/92 dark:bg-[#11151E]/92 p-6 sm:p-7"
            >
              <div>
                <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">
                  {article.category} <span aria-hidden="true">·</span> {article.date}{' '}
                  <span aria-hidden="true">·</span> {article.readTime}
                </p>
                <h3 className="mt-2.5 text-xl font-semibold leading-snug text-[#111318] dark:text-[#F4F5F7]">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5566] dark:text-[#AEB7C7]">
                  {article.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5E2D9] dark:border-white/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6B16] dark:text-[#E5B95C] hover:underline cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Article</span>
                </button>

                {article.externalUrl && isSafeExternalUrl(article.externalUrl) && (
                  <a
                    href={article.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] dark:text-[#6BA0FF] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{article.externalLabel || 'Read More'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 09. Courses & Certifications */}
      <section
        id="courses"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
      >
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
            09. Courses &amp; Certifications
          </h2>
          <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
            Structured learning programs, applied enterprise tracks, and leadership credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COURSES_DATA.map((course) => (
            <article
              key={course.id}
              className="radiant-card rounded-2xl border border-[#E5DFCF] dark:border-white/10 bg-white/92 dark:bg-[#11151E]/92 p-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-xs font-medium text-[#9A6B16] dark:text-[#E5B95C]">
                  {course.issuer}
                </p>
                <span className="font-mono text-xs tabular-nums text-[#5A6070] dark:text-[#8E98A8] whitespace-nowrap shrink-0">
                  {course.period}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-[#111318] dark:text-[#F4F5F7]">
                {course.title}
              </h3>
              <p className="mt-1 text-xs text-[#5A6070] dark:text-[#8E98A8]">{course.focus}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#4E5566] dark:text-[#AEB7C7]">
                {course.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
