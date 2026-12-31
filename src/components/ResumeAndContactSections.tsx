import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  PROFILE,
  RESUME_PDF_PATH,
} from '../data/portfolioData';
import {
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioLogic';

export function ResumeAndContactSections() {
  const [form, setForm] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedData(null);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const mailtoUrl = submittedData
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(submittedData.subject)}&body=${encodeURIComponent(
        `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`,
      )}`
    : `mailto:${PROFILE.email}`;

  return (
    <>
      {/* 13. Resume */}
      <section
        id="resume"
        className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-b border-[#E5E2D9] dark:border-white/10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
              13. Resume
            </h2>
            <p className="mt-2 text-sm text-[#5A6070] dark:text-[#8E98A8]">
              Preview or download the attached resume document directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESUME_PDF_PATH}
              download="Saurav_Naik_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-[#9A6B16] hover:bg-[#825911] dark:bg-[#E5B95C] dark:hover:bg-[#F0C871] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#090B10] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>

            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4D0C5] dark:border-white/15 bg-white dark:bg-[#11151E] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#111318] dark:text-[#F4F5F7] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Full Screen</span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5E2D9] dark:border-white/10 bg-white dark:bg-[#11151E] overflow-hidden">
          <object
            data={RESUME_PDF_PATH}
            type="application/pdf"
            className="w-full h-[540px] sm:h-[680px] bg-[#EFECE5] dark:bg-[#0B0E16]"
            aria-label="Saurav Naik Resume PDF preview"
          >
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              <p className="font-mono text-xs uppercase tracking-wider text-[#9A6B16] dark:text-[#E5B95C]">
                Saurav_Naik_Resume.pdf · 3 Pages
              </p>
              <h3 className="mt-2 text-xl font-semibold text-[#111318] dark:text-[#F4F5F7]">
                Attached Curriculum Vitae
              </h3>
              <p className="mt-3 text-sm text-[#4E5566] dark:text-[#AEB7C7] max-w-lg leading-relaxed">
                Includes full details for MIT-WPU B.Tech (8.37 CGPA), Synechron Oracle EBS R12 role,
                CDAC LLM internship, 4 engineering projects, 3 peer-reviewed research papers,
                technical skills, and awards.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={RESUME_PDF_PATH}
                  download="Saurav_Naik_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#9A6B16] hover:bg-[#825911] dark:bg-[#E5B95C] dark:hover:bg-[#F0C871] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#090B10]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume PDF</span>
                </a>
                <a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4D0C5] dark:border-white/15 px-4 py-2.5 text-sm font-medium text-[#111318] dark:text-[#F4F5F7]"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open in New Tab</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </section>

      {/* 14. Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-[#F4F5F7]">
                14. Contact
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4E5566] dark:text-[#AEB7C7]">
                Open to conversations around enterprise software engineering, AI/LLM research
                collaborations, full-stack development, and data engineering roles.
              </p>
            </div>

            <div className="pt-4 space-y-4 border-t border-[#E5E2D9] dark:border-white/10 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-[#9A6B16] dark:text-[#E5B95C] shrink-0" />
                <div>
                  <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[#111318] dark:text-[#F4F5F7] hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-[#9A6B16] dark:text-[#E5B95C] shrink-0" />
                <div>
                  <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">Phone</p>
                  <a
                    href={`tel:${PROFILE.rawPhone}`}
                    className="font-medium font-mono tabular-nums text-[#111318] dark:text-[#F4F5F7] hover:underline"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-[#9A6B16] dark:text-[#E5B95C] shrink-0" />
                <div>
                  <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">Address</p>
                  <p className="text-[#3D4352] dark:text-[#C9CFD9] leading-relaxed">
                    {PROFILE.address}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-[#6BA0FF] hover:underline"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E5E2D9] dark:border-white/10 bg-white dark:bg-[#11151E] p-6 sm:p-8 space-y-5"
            >
              {submittedData && (
                <div
                  role="status"
                  className="rounded-xl border border-[#9A6B16]/40 dark:border-[#E5B95C]/40 bg-[#9A6B16]/8 dark:bg-[#E5B95C]/10 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 text-sm text-[#111318] dark:text-[#F4F5F7]">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#9A6B16] dark:text-[#E5B95C] shrink-0" />
                    <span>
                      Message draft prepared for <strong>{submittedData.name}</strong>. Send it directly via your email client below.
                    </span>
                  </div>
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-[#6BA0FF] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Open Mail App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#3D4352] dark:text-[#C9CFD9] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Rohan Kulkarni"
                    className="w-full rounded-lg border border-[#D4D0C5] dark:border-white/15 bg-[#F7F6F2] dark:bg-[#0B0E16] px-3.5 py-2.5 text-sm text-[#111318] dark:text-[#F4F5F7] placeholder:text-[#7B8294] focus:outline-none focus:border-[#9A6B16] dark:focus:border-[#E5B95C]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#3D4352] dark:text-[#C9CFD9] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-[#D4D0C5] dark:border-white/15 bg-[#F7F6F2] dark:bg-[#0B0E16] px-3.5 py-2.5 text-sm text-[#111318] dark:text-[#F4F5F7] placeholder:text-[#7B8294] focus:outline-none focus:border-[#9A6B16] dark:focus:border-[#E5B95C]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#3D4352] dark:text-[#C9CFD9] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Project collaboration, role inquiry, or research question"
                  className="w-full rounded-lg border border-[#D4D0C5] dark:border-white/15 bg-[#F7F6F2] dark:bg-[#0B0E16] px-3.5 py-2.5 text-sm text-[#111318] dark:text-[#F4F5F7] placeholder:text-[#7B8294] focus:outline-none focus:border-[#9A6B16] dark:focus:border-[#E5B95C]"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#3D4352] dark:text-[#C9CFD9] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Write your message here…"
                  className="w-full rounded-lg border border-[#D4D0C5] dark:border-white/15 bg-[#F7F6F2] dark:bg-[#0B0E16] px-3.5 py-2.5 text-sm text-[#111318] dark:text-[#F4F5F7] placeholder:text-[#7B8294] focus:outline-none focus:border-[#9A6B16] dark:focus:border-[#E5B95C] resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.message}</p>
                )}
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  className="rounded-lg bg-[#111318] hover:bg-[#262B36] dark:bg-[#E5B95C] dark:hover:bg-[#F0C871] px-6 py-2.5 text-sm font-semibold text-white dark:text-[#090B10] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
