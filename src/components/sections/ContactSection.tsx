import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Code2,
  FileText,
  Send,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/profile';
import { SparklingNeonWrap } from '../motion/NeonHeadline';
import { ProximityGridContainer, ProximityScaleMatrix } from '../motion/ProximityScaleGrid';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaPreferences';

type FormStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'sent'; message: string }
  | { state: 'fallback'; message: string }
  | { state: 'error'; message: string };

function ConnectedNodesBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const nodes = Array.from({ length: 26 }, (_, i) => ({
      x: ((i * 97) % 100) * 0.01 * width,
      y: ((i * 53) % 100) * 0.01 * height,
      vx: ((i % 5) - 2) * 0.14 || 0.12,
      vy: (((i + 2) % 5) - 2) * 0.14 || -0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 150) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${0.18 * (1 - d / 150)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.beginPath();
        ctx.arc(nodes[i].x, nodes[i].y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-65"
    />
  );
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' });
  const isMobile = useIsMobile(640);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        state: 'error',
        message: 'Please enter your name, a valid email address, and your message.',
      });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setStatus({
        state: 'error',
        message: 'Please provide a properly formatted email address.',
      });
      return;
    }

    setStatus({ state: 'submitting' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject || 'Portfolio Contact Inquiry',
          message: trimmedMessage,
          _subject: `Portfolio Inquiry from ${trimmedName}: ${trimmedSubject || 'General'}`,
          _template: 'table',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = (await response.json()) as { success?: string | boolean };
      if (data.success === false || data.success === 'false') {
        throw new Error('Form relay rejected submission');
      }

      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setStatus({
        state: 'sent',
        message: `Message delivered to ${PROFILE.email}. Thank you for reaching out.`,
      });
    } catch {
      const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        trimmedSubject || `Portfolio Message from ${trimmedName}`
      )}&body=${encodeURIComponent(
        `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`
      )}`;
      window.location.href = mailtoUrl;
      setStatus({
        state: 'fallback',
        message:
          'Direct relay was unavailable, so your default email client was opened with your pre-filled message.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-x-clip border-t border-slate-800/80 bg-[#090E1D] py-14 sm:py-16"
    >
      <ConnectedNodesBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="font-mono text-xs tracking-widest text-pink-400 uppercase">
            06 // Let&apos;s Connect
          </span>
          <SparklingNeonWrap intense className="mt-2 block">
            <h2 className="text-3xl leading-[1.04] font-bold sm:text-4xl lg:text-5xl">
              <span className="neon-stroke-pink block uppercase">HAVE AN INTERESTING PROBLEM?</span>
              <span className="neon-stroke-cyan mt-1 block uppercase">
                LET&apos;S BUILD INTELLIGENCE.
              </span>
            </h2>
          </SparklingNeonWrap>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Open to AI/ML engineering internships, systems engineering collaborations, hackathon teams, and research projects.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Verified Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex min-w-0 items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 transition-colors hover:border-cyan-400/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="block font-mono text-[10px] text-slate-400 uppercase">Email</span>
                <span className="block break-all text-sm font-semibold text-white">{PROFILE.email}</span>
              </div>
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 transition-colors hover:border-cyan-400/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <span className="block font-mono text-[10px] text-slate-400 uppercase">Phone</span>
                <span className="text-sm font-semibold text-white">{PROFILE.phone}</span>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <span className="block font-mono text-[10px] text-slate-400 uppercase">
                  Location
                </span>
                <span className="text-sm font-semibold text-white">{PROFILE.location}</span>
              </div>
            </div>

            <ProximityGridContainer
              radius={150}
              maxScale={1.09}
              minScale={0.97}
              liftY={-4}
              className="grid grid-cols-2 gap-3 pt-2"
            >
              <a
                data-proximity-item=""
                href={PROFILE.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
              >
                <GitHubIcon className="h-4 w-4" /> GitHub
              </a>
              <a
                data-proximity-item=""
                href={PROFILE.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
              >
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
              <a
                data-proximity-item=""
                href={PROFILE.socials[2].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
              >
                <Code2 className="h-4 w-4" /> LeetCode
              </a>
              <a
                data-proximity-item=""
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-3 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20"
              >
                <FileText className="h-4 w-4" /> Resume PDF
              </a>
            </ProximityGridContainer>

            {/* Interactive GSAP Proximity Signal Matrix */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4 backdrop-blur-md">
              <ProximityScaleMatrix
                rows={isMobile ? 3 : 4}
                cols={isMobile ? 10 : 14}
                shape="dot"
                palette="cyan-pink"
                radius={115}
                minScale={0.55}
                maxScale={2.2}
                label="NEURAL LINK // PROXIMITY GRID"
              />
            </div>
          </div>

          {/* Real Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-800 bg-slate-950/85 p-6 backdrop-blur-xl sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs text-slate-300">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs text-slate-300">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="block font-mono text-xs text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI/ML role, research collaboration, or project inquiry"
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block font-mono text-xs text-slate-300">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you're building or looking to collaborate on..."
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {status.state !== 'idle' && status.state !== 'submitting' && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                    status.state === 'error'
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                      : status.state === 'sent'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                  }`}
                >
                  {status.state === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status.state === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  Open Email Client
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
