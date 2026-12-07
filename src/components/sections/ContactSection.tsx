import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profileData } from '../../data/profile';
import type { SocialLink } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from '../ui/SocialIcons';

const socialIcons: Record<SocialLink['id'], typeof GitHubIcon> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
};

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'mailto-fallback' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    if (!web3FormsKey) {
      // Graceful mailto fallback until VITE_WEB3FORMS_KEY is configured
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
      setStatus('mailto-fallback');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          subject: `New Portfolio Message from ${name.trim()}`,
        }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (result.success) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setErrorMsg(result.message || 'Could not send message. Please try direct email.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error sending message. Please use direct email instead.');
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          code="06 // CONTACT"
          title="Let's connect."
          subtitle="Open to software engineering internship opportunities, technical collaborations, and conversations about backend, cloud, or AI systems."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Direct Channels & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
              <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                Direct Email
              </p>
              <a
                href={`mailto:${profileData.email}`}
                className="mt-2 block break-all text-base font-medium text-[var(--text-primary)] transition-opacity hover:opacity-80"
              >
                {profileData.email}
              </a>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${profileData.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  <span>Open mail app</span>
                </a>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-4 font-mono text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{profileData.location}</span>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
              <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                Social Profiles
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {profileData.socials.map((social) => {
                  const Icon = socialIcons[social.id];
                  if (social.url) {
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                      >
                        <Icon className="h-4 w-4 text-[var(--text-muted)]" />
                        <span>{social.label}</span>
                      </a>
                    );
                  }
                  return (
                    <span
                      key={social.id}
                      aria-disabled="true"
                      title={`Add your ${social.label} URL in src/data/profile.ts`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 px-3.5 py-2.5 text-sm text-[var(--text-muted)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-4 w-4 opacity-60" />
                        <span>{social.label}</span>
                      </span>
                      <span className="font-mono text-[10px]">pending</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 font-mono text-xs text-[var(--text-muted)]">
              <span>message.compose()</span>
              <span>{web3FormsKey ? 'web3forms: active' : 'mailto: ready'}</span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the internship role, project, or opportunity..."
                className="mt-2 w-full resize-y rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
              />
            </div>

            {status === 'error' && (
              <p role="alert" className="mt-4 font-mono text-xs text-red-400">
                {errorMsg}
              </p>
            )}
            {status === 'sent' && (
              <p role="status" className="mt-4 font-mono text-xs text-[var(--text-primary)]">
                Message sent successfully. Thank you for reaching out!
              </p>
            )}
            {status === 'mailto-fallback' && (
              <p role="status" className="mt-4 font-mono text-xs text-[var(--text-secondary)]">
                Opened your default email client addressed to {profileData.email}.
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-fill)] px-6 py-2.5 text-sm font-medium text-[var(--accent-text)] transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-4 w-4" strokeWidth={1.75} />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>

              {!web3FormsKey && (
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Set VITE_WEB3FORMS_KEY to enable direct API submission
                </span>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
