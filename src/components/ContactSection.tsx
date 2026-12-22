import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { OWNER, WorkCategory } from '../data/portfolioData';

export type InquiryServiceOption = WorkCategory | 'full-package';

interface SavedInquiry {
  name: string;
  contact: string;
  service: InquiryServiceOption;
  timeline: string;
  message: string;
  submittedAt: string;
}

interface ContactSectionProps {
  selectedService: InquiryServiceOption;
  onServiceChange: (service: InquiryServiceOption) => void;
  referenceProject: string | null;
  onClearReference: () => void;
}

const SERVICE_OPTIONS: { value: InquiryServiceOption; label: string }[] = [
  { value: 'websites', label: 'Website Design' },
  { value: 'video-ads', label: 'Video Ads & Reels' },
  { value: 'social-posts', label: 'Social Media Posts' },
  { value: 'thumbnails', label: 'YT Thumbnails' },
  { value: 'full-package', label: 'Complete Package' },
];

const TIMELINE_OPTIONS = [
  'Urgent (Within 1 week)',
  '2–3 Weeks',
  '1 Month',
  'Flexible Schedule',
];

const STORAGE_KEY = 'kuldeep_shrivas_last_inquiry_v1';

function getServiceLabel(value: InquiryServiceOption): string {
  return SERVICE_OPTIONS.find((item) => item.value === value)?.label ?? 'Website Design';
}

export default function ContactSection({
  selectedService,
  onServiceChange,
  referenceProject,
  onClearReference,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; contact?: string; message?: string }>({});
  const [copied, setCopied] = useState(false);
  const [savedInquiry, setSavedInquiry] = useState<SavedInquiry | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedInquiry) : null;
    } catch {
      return null;
    }
  });
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (referenceProject) {
      setMessage((prev) =>
        prev.trim().length > 0
          ? prev
          : `Interested in a project similar to "${referenceProject}". Here are a few details about my business and goals: `
      );
      setShowSuccess(false);
    }
  }, [referenceProject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const nextErrors: { name?: string; contact?: string; message?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const cleanContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const isPhone = /^[+\d][\d\s-]{7,}$/.test(cleanContact);
    if (!isEmail && !isPhone) {
      nextErrors.contact = 'Enter a valid email address or phone/WhatsApp number.';
    }
    if (message.trim().length < 12) {
      nextErrors.message = 'Tell me briefly what you want to build (at least 12 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const record: SavedInquiry = {
      name: name.trim(),
      contact: contact.trim(),
      service: selectedService,
      timeline,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota restrictions
    }

    setSavedInquiry(record);
    setShowSuccess(true);
    setName('');
    setContact('');
    setMessage('');
    setErrors({});
    onClearReference();
  };

  const mailtoHref = savedInquiry
    ? `mailto:${OWNER.email}?subject=${encodeURIComponent(
        `Project Inquiry: ${getServiceLabel(savedInquiry.service)} — ${savedInquiry.name}`
      )}&body=${encodeURIComponent(
        `Hi Mr. Kuldeep Shrivas,\n\nName: ${savedInquiry.name}\nContact: ${savedInquiry.contact}\nService: ${getServiceLabel(savedInquiry.service)}\nTimeline: ${savedInquiry.timeline}\n\nProject Brief:\n${savedInquiry.message}`
      )}`
    : `mailto:${OWNER.email}?subject=${encodeURIComponent('New Project Inquiry')}`;

  return (
    <section id="about" className="border-t border-zinc-800/80 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: About Mr. Kuldeep Shrivas & direct email */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                About &amp; Direct Contact
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                One studio partner for web, motion, and social design.
              </h2>

              <blockquote className="mt-8 font-serif text-xl italic leading-relaxed text-zinc-200 sm:text-2xl">
                “Good design isn’t decoration—it’s how clearly people understand your offer and decide to message you.”
              </blockquote>

              <p className="mt-6 text-sm leading-relaxed text-zinc-400 sm:text-base">
                I am <span className="font-medium text-zinc-100">{OWNER.fullName}</span>, an independent web builder, video ad editor, and visual designer. Instead of coordinating separate freelancers for your website, reels, and daily posts, everything stays sharp, consistent, and aligned with your business goals.
              </p>
            </div>

            <div className="mt-10 border-t border-zinc-800 pt-8 space-y-5">
              <div>
                <p className="text-xs text-zinc-500">Phone &amp; WhatsApp</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-4">
                  <a
                    href={OWNER.phoneHref}
                    className="inline-flex items-center gap-2 text-base font-medium tabular-nums text-zinc-100 transition-colors hover:text-[#F2B705]"
                  >
                    <span>{OWNER.phone}</span>
                  </a>
                  <a
                    href={OWNER.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-[#F2B705] hover:text-[#F2B705]"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs text-zinc-500">Direct Email</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${OWNER.email}`}
                    className="inline-flex min-w-0 items-center gap-2 text-sm sm:text-base font-medium text-zinc-100 transition-colors hover:text-[#F2B705]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#F2B705]" />
                    <span className="break-all">{OWNER.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F2B705]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  {OWNER.businessName} ·{' '}
                  <a
                    href={OWNER.websiteHref}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-400 underline-offset-4 hover:text-zinc-200 hover:underline"
                  >
                    {OWNER.website}
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span>{OWNER.availability}</span>
                <span aria-hidden="true">·</span>
                <span>{OWNER.responseWindow}</span>
              </div>
            </div>
          </div>

          {/* Right column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div
              id="contact"
              className="rounded-2xl border border-zinc-800 bg-[#0F0F11] p-6 sm:p-8 lg:p-10"
            >
              {showSuccess && savedInquiry ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2B705]/15 text-[#F2B705]">
                    <Check className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold text-zinc-100">
                      Inquiry saved, {savedInquiry.name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      Your project brief for{' '}
                      <span className="text-zinc-100">{getServiceLabel(savedInquiry.service)}</span>{' '}
                      is ready. Click below to send it directly via your email app, or review the details anytime.
                    </p>
                  </div>

                  <div className="space-y-2 border-y border-zinc-800 py-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-500">Contact</span>
                      <span className="text-zinc-200">{savedInquiry.contact}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-500">Timeline</span>
                      <span className="text-zinc-200">{savedInquiry.timeline}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-500">Saved On</span>
                      <span className="tabular-nums text-zinc-200">{savedInquiry.submittedAt}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#ffd033]"
                    >
                      <span>Open in Email App</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowSuccess(false)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 cursor-pointer"
                    >
                      Send Another Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-100">
                      Start a Project
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-400">
                      Tell me what you need—website, video ad, or social media post campaign.
                    </p>
                  </div>

                  {/* Service selector */}
                  <div>
                    <label className="block text-xs font-medium text-zinc-300">
                      What do you need help with?
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((option) => {
                        const active = selectedService === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => onServiceChange(option.value)}
                            className={`rounded-lg border px-3.5 py-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              active
                                ? 'border-[#F2B705] bg-[#F2B705]/12 text-[#F2B705]'
                                : 'border-zinc-800 bg-[#0a0a0c] text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g. Rohan Sharma"
                        className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#050505] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#F2B705] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-contact"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Email or WhatsApp Number
                      </label>
                      <input
                        id="inquiry-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (errors.contact)
                            setErrors((prev) => ({ ...prev, contact: undefined }));
                        }}
                        placeholder="you@domain.com or +91 98..."
                        className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#050505] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#F2B705] focus:outline-none"
                      />
                      {errors.contact && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.contact}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-timeline"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Expected Timeline
                    </label>
                    <select
                      id="inquiry-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-zinc-800 bg-[#050505] px-4 py-3 text-sm text-zinc-100 transition-colors focus:border-[#F2B705] focus:outline-none"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share your business type, what kind of website/video/posts you need, and any reference style..."
                      className="mt-2 w-full resize-y rounded-lg border border-zinc-800 bg-[#050505] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#F2B705] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <p className="text-xs text-zinc-500">
                      {savedInquiry
                        ? `Last draft saved on ${savedInquiry.submittedAt}.`
                        : 'No spam—direct reply from Mr. Kuldeep Shrivas.'}
                    </p>

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#F2B705] px-6 py-2.5 text-sm font-semibold text-[#050505] whitespace-nowrap transition-colors hover:bg-[#ffd033] sm:w-auto cursor-pointer"
                    >
                      <span>Prepare Inquiry</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
