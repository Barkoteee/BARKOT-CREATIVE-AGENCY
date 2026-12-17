import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Mail,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import type { PortfolioProject } from '../data/studioData';
import { KineticPillButton } from './MotionButton';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onBookSimilar: (category: string) => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onBookSimilar,
}: ProjectModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomed) {
          setZoomed(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, zoomed, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090A0F]/70 backdrop-blur-xl p-3 sm:p-4 md:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="relative w-full max-w-4xl bg-white/92 dark:bg-[#11131C]/92 backdrop-blur-2xl rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-[0_32px_90px_-18px_rgba(223,39,52,0.28),0_20px_50px_-18px_rgba(0,0,0,0.45)] border border-white/60 dark:border-white/15 my-auto max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[2.5px] w-full bg-gradient-to-r from-transparent via-[#DF2734] to-transparent" />

            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span className="text-[#DF2734] font-semibold">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.client}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
              </div>
              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label="Close case study"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-zinc-100 dark:bg-white/10 text-[#111216] dark:text-white hover:bg-[#DF2734] hover:text-white dark:hover:bg-[#DF2734] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6 md:p-8">
              {zoomed ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base sm:text-lg font-bold text-[#111216] dark:text-white">
                      {project.title} — Full Board Inspection
                    </h3>
                    <button
                      type="button"
                      onClick={() => setZoomed(false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-white/10 text-xs font-semibold text-[#111216] dark:text-white hover:bg-[#DF2734] hover:text-white transition-colors cursor-pointer"
                    >
                      <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Back to Overview</span>
                    </button>
                  </div>
                  <div className="w-full max-w-xl mx-auto aspect-[4/5] rounded-[20px] overflow-hidden ring-1 ring-black/10 dark:ring-white/15 shadow-2xl bg-white dark:bg-[#0E1017]">
                    <img
                      src={project.imageHiRes ?? project.image}
                      alt={project.imageAlt}
                      width={1440}
                      height={1800}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-start">
                  <div className="lg:col-span-5 space-y-3">
                    <button
                      type="button"
                      onClick={() => setZoomed(true)}
                      className="group relative block aspect-[4/5] w-full max-w-sm mx-auto rounded-[20px] overflow-hidden bg-white dark:bg-[#0E1017] ring-1 ring-black/[0.08] dark:ring-white/[0.12] shadow-lg cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
                    >
                      <img
                        src={project.imageHiRes ?? project.image}
                        alt={project.imageAlt}
                        width={1440}
                        height={1800}
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 text-white text-[11px] font-semibold backdrop-blur-md opacity-90 group-hover:bg-[#DF2734] transition-colors">
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        <span>Expand Board</span>
                      </span>
                    </button>

                    {/* Brand Color Palette Strip */}
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      {project.palette.map((swatch) => (
                        <div
                          key={swatch.hex}
                          className="inline-flex items-center gap-1.5 text-[11px] text-zinc-600 dark:text-zinc-300"
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full ring-1 ring-black/15 dark:ring-white/20"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <span className="font-medium">{swatch.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                    <div className="space-y-2">
                      <h3
                        id="case-study-title"
                        className="text-xl sm:text-2xl md:text-3xl font-bold text-[#111216] dark:text-white tracking-tight"
                      >
                        {project.title}
                      </h3>
                      <p className="text-[14px] sm:text-[15px] md:text-[16px] text-[#52525B] dark:text-zinc-400 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                      {project.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="rounded-2xl bg-[#FAFAFA] dark:bg-[#171A26] p-3.5 sm:p-4 border border-black/[0.05] dark:border-white/[0.06]"
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1">
                            {spec.label}
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-[#111216] dark:text-white tabular-nums">
                            {spec.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 pt-1">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                          The Brief
                        </h4>
                        <p className="text-[13.5px] sm:text-[14px] text-[#52525B] dark:text-zinc-400 leading-relaxed">
                          {project.challenge}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                          Craft &amp; Outcome
                        </h4>
                        <p className="text-[13.5px] sm:text-[14px] text-[#52525B] dark:text-zinc-400 leading-relaxed">
                          {project.outcome}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {project.deliverables.map((item, idx) => (
                          <span key={item} className="inline-flex items-center gap-2">
                            <span>{item}</span>
                            {idx < project.deliverables.length - 1 && (
                              <span aria-hidden="true">·</span>
                            )}
                          </span>
                        ))}
                      </div>

                      <KineticPillButton
                        onClick={() => onBookSimilar(project.category)}
                        variant="crimson"
                        className="pl-5 pr-1.5 py-1.5 text-sm shrink-0"
                      >
                        Inquire About Similar Work
                      </KineticPillButton>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface InquiryModalProps {
  isOpen: boolean;
  initialScope: string;
  onClose: () => void;
}

export function ProjectInquiryModal({
  isOpen,
  initialScope,
  onClose,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(initialScope || 'Brand Identity & Systems');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const telegramAnchorRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (initialScope) setScope(initialScope);
  }, [initialScope]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const subjectText = `New Project Brief: ${scope} — ${name.trim() || 'Client'}`;
  const bodyText = [
    `Name: ${name.trim()}`,
    `Reply Email: ${email.trim()}`,
    `Discipline: ${scope}`,
    '',
    'Project Summary & Timeline:',
    notes.trim() || 'Not specified',
  ].join('\n');

  const telegramMessage = [
    'New Project Brief — Barkot Studio',
    `Name: ${name.trim() || 'Client'}`,
    `Email: ${email.trim() || 'Not provided'}`,
    `Service: ${scope}`,
    `Details: ${notes.trim() || 'Not specified'}`,
  ].join('\n');

  const telegramUrl = `https://t.me/BarkotR?text=${encodeURIComponent(telegramMessage)}`;

  const mailtoUrl = `mailto:barkotteketel943@gmail.com?subject=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;

  const copyTextToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback for restricted preview frames
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const sendEmailBackup = () => {
    const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();
    const endpoint = web3FormsKey
      ? 'https://api.web3forms.com/submit'
      : 'https://formsubmit.co/ajax/barkotteketel943@gmail.com';

    const payload = web3FormsKey
      ? {
          access_key: web3FormsKey,
          from_name: 'Barkot Studio | Creative Agency',
          subject: subjectText,
          name: name.trim(),
          email: email.trim(),
          replyto: email.trim(),
          discipline: scope,
          message: notes.trim() || 'Not specified',
        }
      : {
          name: name.trim(),
          email: email.trim(),
          _replyto: email.trim(),
          _subject: subjectText,
          discipline: scope,
          message: notes.trim() || 'Not specified',
          _template: 'table',
        };

    fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    }).catch(() => undefined);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!name.trim() || !email.trim()) return;

    copyTextToClipboard(telegramMessage).then((ok) => {
      if (ok) setCopied(true);
    });
    sendEmailBackup();
    setSubmitted(true);
    telegramAnchorRef.current?.click();
  };

  const handleCopyBrief = async () => {
    const ok = await copyTextToClipboard(telegramMessage);
    setCopied(ok);
    if (ok) {
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setCopied(false);
    setName('');
    setEmail('');
    setNotes('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090A0F]/65 backdrop-blur-xl p-4 overflow-y-auto"
          onClick={resetAndClose}
        >
          {/* Ambient crimson atmospheric glow behind modal */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(223,39,52,0.24),transparent_60%)]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="relative w-full max-w-xl my-auto rounded-[26px] sm:rounded-[36px] overflow-hidden bg-white/82 dark:bg-[#0F111A]/82 backdrop-blur-2xl border border-white/65 dark:border-white/15 shadow-[0_32px_90px_-16px_rgba(223,39,52,0.34),0_20px_50px_-18px_rgba(0,0,0,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top crimson luminous edge line */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
              className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#DF2734] to-transparent"
            />

            {/* Specular inner glass sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/60 via-white/15 to-transparent dark:from-white/[0.08] dark:via-white/[0.02]"
            />

            {/* Animated crimson ambient glass orbs */}
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, 22, 0], y: [0, -16, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 7.5, ease: 'easeInOut' }}
              className="pointer-events-none -top-16 -right-16 absolute w-56 h-56 rounded-full bg-[#DF2734]/22 dark:bg-[#DF2734]/28 blur-3xl"
            />
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, -18, 0], y: [0, 14, 0], scale: [1, 1.12, 1] }}
              transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
              className="pointer-events-none -bottom-20 -left-16 absolute w-52 h-52 rounded-full bg-[#DF2734]/16 dark:bg-[#DF2734]/20 blur-3xl"
            />

            <div className="relative z-10 p-5 sm:p-8">
              <div className="flex items-start justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DF2734]/12 dark:bg-[#DF2734]/20 border border-[#DF2734]/25 mb-2.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DF2734] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DF2734]" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#DF2734]">
                      Studio Booking
                    </span>
                  </div>
                  <h3
                    id="inquiry-modal-title"
                    className="text-2xl sm:text-[28px] font-bold text-[#111216] dark:text-white tracking-tight leading-tight"
                  >
                    Start a Project
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#52525B] dark:text-zinc-400 mt-1">
                    Fill in your brief—we&apos;ll copy it to your clipboard and pre-fill it in Telegram (@BarkotR).
                  </p>
                </div>

                {/* Hidden Telegram launcher triggered synchronously on form submit */}
                <a
                  ref={telegramAnchorRef}
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden"
                  aria-hidden="true"
                >
                  Open Telegram
                </a>

                <motion.button
                  type="button"
                  whileHover={{ rotate: 90, scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  onClick={resetAndClose}
                  aria-label="Close booking dialog"
                  className="w-10 h-10 rounded-full bg-white/75 dark:bg-white/10 backdrop-blur-md border border-black/[0.08] dark:border-white/15 text-[#111216] dark:text-white hover:bg-[#DF2734] hover:border-[#DF2734] hover:text-white dark:hover:bg-[#DF2734] flex items-center justify-center shadow-sm transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF2734]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="py-3 text-center space-y-4"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -35 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-[#DF2734]/20 to-emerald-500/20 border border-[#DF2734]/30 text-[#DF2734] dark:text-white flex items-center justify-center mx-auto shadow-[0_12px_30px_-8px_rgba(223,39,52,0.4)]"
                  >
                    <CheckCircle2 className="w-7 h-7 text-[#DF2734]" aria-hidden="true" />
                  </motion.div>

                  <div className="space-y-1.5">
                    <h4 className="text-xl sm:text-2xl font-bold text-[#111216] dark:text-white tracking-tight">
                      Brief Ready in Telegram
                    </h4>
                    <p className="text-xs sm:text-sm text-[#52525B] dark:text-zinc-300 max-w-md mx-auto leading-relaxed">
                      {copied
                        ? 'Your project brief is copied to your clipboard and pre-filled in @BarkotR’s chat box.'
                        : 'Your project brief is pre-filled in @BarkotR’s Telegram typing box—just hit Send.'}
                    </p>
                  </div>

                  {/* Preview of copied / pre-filled brief */}
                  <div className="text-left rounded-2xl bg-[#FAFAFA] dark:bg-[#161926] border border-black/[0.06] dark:border-white/10 p-3.5 sm:p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                        Copied Brief Preview
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-black/[0.08] dark:border-white/15 text-[11px] font-semibold text-[#111216] dark:text-white hover:border-[#DF2734] transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-500" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-xs font-sans whitespace-pre-wrap text-[#27272A] dark:text-zinc-200 leading-relaxed">
                      {telegramMessage}
                    </pre>
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <motion.a
                      href={telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        copyTextToClipboard(telegramMessage).then((ok) => {
                          if (ok) setCopied(true);
                        });
                      }}
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#DF2734] hover:bg-[#C41E2A] text-white text-sm font-semibold shadow-[0_14px_30px_-10px_rgba(223,39,52,0.55)] transition-colors"
                    >
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="w-4 h-4">
                        <path
                          d="M21.2 4.4L2.9 11.5c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 10.9-6.9c.5-.3 1-.1.6.2l-8.8 8-.3 4.9c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.5-1.7z"
                          fill="currentColor"
                        />
                      </svg>
                      <span>Open @BarkotR on Telegram</span>
                    </motion.a>

                    <KineticPillButton
                      onClick={resetAndClose}
                      variant="outline"
                      showArrow={false}
                      className="w-full sm:w-auto px-6 py-3 text-sm"
                    >
                      Done
                    </KineticPillButton>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Hidden spam honeypot field */}
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.04 }}
                    >
                      <label
                        htmlFor="client-name"
                        className="block text-xs font-semibold text-[#3F3F46] dark:text-zinc-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="client-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-2xl border border-black/[0.08] dark:border-white/[0.12] bg-white/65 dark:bg-white/[0.05] backdrop-blur-md text-sm text-[#111216] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#DF2734] focus:ring-4 focus:ring-[#DF2734]/15 focus:bg-white/95 dark:focus:bg-[#161926]/90 transition-all duration-200"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.08 }}
                    >
                      <label
                        htmlFor="client-email"
                        className="block text-xs font-semibold text-[#3F3F46] dark:text-zinc-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="client-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@yourbrand.com"
                        className="w-full px-4 py-2.5 rounded-2xl border border-black/[0.08] dark:border-white/[0.12] bg-white/65 dark:bg-white/[0.05] backdrop-blur-md text-sm text-[#111216] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#DF2734] focus:ring-4 focus:ring-[#DF2734]/15 focus:bg-white/95 dark:focus:bg-[#161926]/90 transition-all duration-200"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.12 }}
                  >
                    <label
                      htmlFor="project-scope"
                      className="block text-xs font-semibold text-[#3F3F46] dark:text-zinc-300 mb-1.5"
                    >
                      Project Discipline
                    </label>
                    <div className="relative">
                      <select
                        id="project-scope"
                        name="discipline"
                        value={scope}
                        onChange={(e) => setScope(e.target.value)}
                        className="w-full appearance-none px-4 pr-10 py-2.5 rounded-2xl border border-black/[0.08] dark:border-white/[0.12] bg-white/65 dark:bg-white/[0.05] backdrop-blur-md text-sm font-medium text-[#111216] dark:text-white focus:outline-none focus:border-[#DF2734] focus:ring-4 focus:ring-[#DF2734]/15 focus:bg-white/95 dark:focus:bg-[#161926]/90 transition-all duration-200 cursor-pointer"
                      >
                        <option value="Brand Identity & Systems" className="dark:bg-[#11131C]">
                          Brand Identity &amp; Systems
                        </option>
                        <option value="Monthly Social Media Design" className="dark:bg-[#11131C]">
                          Monthly Social Media Design
                        </option>
                        <option value="Website Design & Development" className="dark:bg-[#11131C]">
                          Website Design &amp; Development
                        </option>
                        <option value="Complete Brand + Web Package" className="dark:bg-[#11131C]">
                          Complete Brand + Web Package
                        </option>
                      </select>
                      <ChevronDown
                        className="w-4 h-4 text-[#DF2734] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.16 }}
                  >
                    <label
                      htmlFor="project-notes"
                      className="block text-xs font-semibold text-[#3F3F46] dark:text-zinc-300 mb-1.5"
                    >
                      Project Summary &amp; Timeline
                    </label>
                    <textarea
                      id="project-notes"
                      name="message"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your launch date, brand goals, social retainer, or website vision."
                      className="w-full px-4 py-3 rounded-2xl border border-black/[0.08] dark:border-white/[0.12] bg-white/65 dark:bg-white/[0.05] backdrop-blur-md text-sm text-[#111216] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#DF2734] focus:ring-4 focus:ring-[#DF2734]/15 focus:bg-white/95 dark:focus:bg-[#161926]/90 transition-all duration-200 resize-none"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.2 }}
                    className="pt-2 space-y-2.5"
                  >
                    <KineticPillButton
                      type="submit"
                      variant="crimson"
                      className="w-full pl-6 pr-2 py-2.5 justify-between shadow-[0_18px_40px_-10px_rgba(223,39,52,0.6)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="w-4 h-4">
                          <path
                            d="M21.2 4.4L2.9 11.5c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 10.9-6.9c.5-.3 1-.1.6.2l-8.8 8-.3 4.9c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.5-1.7z"
                            fill="currentColor"
                          />
                        </svg>
                        <span>Send to Telegram (@BarkotR)</span>
                      </span>
                    </KineticPillButton>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.06] backdrop-blur-md hover:border-[#DF2734]/60 text-xs sm:text-sm font-semibold text-[#111216] dark:text-white transition-all cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                            <span>Copied to Clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-[#DF2734]" aria-hidden="true" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>

                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.06] backdrop-blur-md hover:border-[#DF2734]/60 text-xs sm:text-sm font-semibold text-[#111216] dark:text-white transition-all"
                      >
                        <Mail className="w-4 h-4 text-[#DF2734]" aria-hidden="true" />
                        <span>Email Instead</span>
                      </a>
                    </div>
                  </motion.div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
