import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Check, Copy, Info, Mail, Send } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { SITE_CONFIG } from '../data/siteConfig';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nameClean = fullName.trim();
    const emailClean = email.trim();
    const subjectClean = subject.trim();
    const messageClean = message.trim();

    if (!nameClean || nameClean.length < 2) {
      setError('Please enter your full name.');
      setPreparedMailto(null);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
      setError('Please enter a valid email address.');
      setPreparedMailto(null);
      return;
    }
    if (!subjectClean || subjectClean.length < 3) {
      setError('Please enter a brief subject.');
      setPreparedMailto(null);
      return;
    }
    if (!messageClean || messageClean.length < 10) {
      setError('Please enter a message of at least 10 characters.');
      setPreparedMailto(null);
      return;
    }

    setError(null);
    const bodyText = `Name: ${nameClean}\nEmail: ${emailClean}\n\n${messageClean}`;
    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subjectClean
    )}&body=${encodeURIComponent(bodyText)}`;
    setPreparedMailto(mailtoUrl);
  };

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: `Contact ${SITE_CONFIG.brandName}`,
      description: `Contact ${SITE_CONFIG.brandName} for calculator feedback, guide corrections, or general inquiries via email.`,
      url: `${SITE_CONFIG.domain}/contact/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_CONFIG.domain}/contact/` },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title={`Contact Us — ${SITE_CONFIG.brandName}`}
        description={`Reach ${SITE_CONFIG.brandName} (${SITE_CONFIG.email}) for calculator feedback, guide suggestions, or technical inquiries.`}
        canonicalPath="/contact/"
        schemas={schemas}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />

        <header className="space-y-2 max-w-2xl">
          <p className="text-xs font-extrabold tracking-[0.1em] uppercase text-[#0284C7] dark:text-[#FFD000]">
            Get in Touch
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
            Contact {SITE_CONFIG.brandName}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Have feedback on a calculator formula, a guide topic suggestion, or a bug report? Reach
            out directly using the email details or form below.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Email Card */}
          <aside className="lg:col-span-5 rounded-3xl rpb-glass border border-[#00B8FF]/35 p-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFD000] to-[#F59E0B] text-[#020817] flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">
                  Direct Email
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-300">
                  Official Contact Method
                </p>
              </div>
            </div>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="block text-base sm:text-lg font-extrabold text-[#0284C7] dark:text-[#00F5D4] underline underline-offset-4 break-all"
            >
              {SITE_CONFIG.email}
            </a>

            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="rpb-btn-gold inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Open Email App
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full rpb-glass border border-[#00B8FF]/40 text-xs font-bold text-[#071B3D] dark:text-white hover:border-[#FFD000]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#00D68F]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <p>
                <strong className="text-[#071B3D] dark:text-white">Founder:</strong>{' '}
                <Link to="/about-founder/" className="text-[#0284C7] dark:text-[#FFD000] hover:underline">
                  {SITE_CONFIG.owner}
                </Link>
              </p>
              <p>
                <strong className="text-[#071B3D] dark:text-white">Network:</strong>{' '}
                <a
                  href={SITE_CONFIG.networkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0284C7] dark:text-[#00F5D4] hover:underline"
                >
                  {SITE_CONFIG.network}
                </a>
              </p>
              <p className="pt-1 leading-relaxed">
                Note: We cannot provide individualized legal, tax, mortgage underwriting, or
                investment advice by email.
              </p>
            </div>
          </aside>

          {/* Contact Form (Honest client-side mailto preparation — no fake server submission) */}
          <section className="lg:col-span-7 rounded-3xl rpb-glass border border-[#8B35FF]/40 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-extrabold text-[#071B3D] dark:text-white">
              Prepare an Email Message
            </h2>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
                    Full Name
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    required
                    className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/35 px-3.5 py-2.5 text-sm text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD000]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/35 px-3.5 py-2.5 text-sm text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD000]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
                  Subject
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Calculator feedback, guide suggestion, or inquiry"
                  required
                  className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/35 px-3.5 py-2.5 text-sm text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD000]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
                  Message
                </span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  placeholder="Share your question, feedback, or details..."
                  required
                  className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/35 px-3.5 py-2.5 text-sm text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD000]"
                />
              </label>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-500/12 border border-rose-500/45 px-4 py-3 flex items-center gap-2 text-xs sm:text-sm font-semibold text-rose-700 dark:text-rose-200"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              {preparedMailto && (
                <div
                  role="status"
                  className="rounded-2xl bg-[#00B8FF]/12 border border-[#00B8FF]/45 p-4 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-100"
                >
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-[#0284C7] dark:text-[#00F5D4] shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      No backend email server is connected on this static website, so your message
                      has <strong>not</strong> been sent automatically. Click below to open your
                      email app pre-filled to <strong>{SITE_CONFIG.email}</strong>.
                    </p>
                  </div>
                  <a
                    href={preparedMailto}
                    className="rpb-btn-emerald inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    Send via Email App
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="rpb-btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Prepare Email Draft
              </button>
            </form>

            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              This site runs purely in your browser with no server-side mail queue. All direct
              correspondence goes straight to{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="underline text-[#0284C7] dark:text-[#00F5D4]"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
