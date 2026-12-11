import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Download,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { FadeIn } from '../ui/MotionPrimitives';
import { SocialIcon } from '../ui/SocialIcons';

/**
 * Split-layout Hero section featuring bold typography, primary CTAs,
 * social links, a clean portrait placeholder with technical accents,
 * a subtle animated blue glow, and a scroll-down indicator.
 */
export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/80 bg-[#0B1120] bg-grid-pattern"
    >
      {/* Subtle animated electric-blue ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
              opacity: [0.45, 0.75, 0.45],
              scale: [1, 1.06, 1],
            }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.18)_0%,rgba(59,130,246,0.04)_45%,transparent_75%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8 lg:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Introduction, Heading, Title, Description, CTAs, Socials */}
          <div className="lg:col-span-7">
            <FadeIn>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6] sm:text-sm">
                HELLO, I&apos;M
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                {PROFILE.name}
              </h1>

              <p className="mt-4 text-lg font-medium tracking-tight text-[#60A5FA] sm:text-xl">
                {PROFILE.headline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                {PROFILE.subheadline}
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button href="#projects" variant="primary" size="lg">
                  Explore My Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  href="/Chet-Bahadur-Oli-CV.pdf"
                  download="Chet-Bahadur-Oli-CV.pdf"
                  variant="secondary"
                  size="lg"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download My CV
                </Button>

                <Button href="#contact" variant="ghost" size="lg">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact Me
                </Button>
              </div>

              {/* Social Links */}
              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-6">
                <span className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                  Connect
                </span>
                <span className="h-3.5 w-px bg-slate-800" aria-hidden="true" />
                <div className="flex items-center gap-3">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.platform === 'email' ? undefined : '_blank'}
                      rel={
                        social.platform === 'email'
                          ? undefined
                          : 'noopener noreferrer'
                      }
                      aria-label={social.label}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#111827]/80 px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#3B82F6]/40 hover:text-[#F8FAFC]"
                    >
                      <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right column: Clean Profile Image Placeholder with Decorative Technical Elements */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.12}>
              <div className="relative mx-auto max-w-sm lg:ml-auto lg:mr-0">
                {/* Subtle blue glow behind portrait frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16),transparent_70%)] blur-xl"
                />

                {/* Technical corner brackets */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2 -top-2 h-5 w-5 border-l-2 border-t-2 border-[#3B82F6]/60 rounded-tl-sm"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 border-r-2 border-t-2 border-[#3B82F6]/60 rounded-tr-sm"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -left-2 h-5 w-5 border-b-2 border-l-2 border-[#3B82F6]/60 rounded-bl-sm"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-[#3B82F6]/60 rounded-br-sm"
                />

                {/* Portrait Card */}
                <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] shadow-2xl shadow-black/40 ring-1 ring-white/5">
                  {/* Top technical bar */}
                  <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0B1120]/80 px-4 py-2.5">
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      {PROFILE.avatarUrl ? 'chet.oli.profile' : 'portrait.placeholder'}
                    </span>
                    <span className="font-mono text-[11px] text-[#60A5FA]">
                      BCA · TU
                    </span>
                  </div>

                  {/* Set PROFILE.avatarUrl in src/data/portfolio.ts when photo is ready */}
                  {PROFILE.avatarUrl ? (
                    <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-[#0B1120]">
                      <img
                        src={PROFILE.avatarUrl}
                        alt={PROFILE.name}
                        className="h-full w-full scale-[1.38] object-cover object-[50%_36%] transition-transform duration-500"
                      />
                      {/* Subtle dark studio vignette for seamless dark-theme integration */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/20 to-[#0B1120]/25 shadow-[inset_0_0_40px_rgba(11,17,32,0.55)]"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                        <p className="text-sm font-semibold tracking-tight text-[#F8FAFC]">
                          {PROFILE.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#94A3B8]">
                          {PROFILE.location}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="relative flex aspect-[4/4.3] flex-col items-center justify-center bg-gradient-to-b from-[#111827] to-[#0B1120] p-8 text-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-grid-pattern opacity-40"
                      />

                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 shadow-inner">
                        <User
                          className="h-12 w-12 text-[#60A5FA]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>

                      <p className="relative mt-5 text-sm font-medium text-[#F8FAFC]">
                        {PROFILE.name}
                      </p>
                      <p className="relative mt-1 font-mono text-xs text-[#94A3B8]">
                        Photo Placeholder
                      </p>
                    </div>
                  )}

                  {/* Bottom technical metadata strip */}
                  <div className="grid grid-cols-2 divide-x divide-slate-800/90 border-t border-slate-800/90 bg-[#0B1120]/80">
                    <div className="flex items-center gap-2 px-4 py-3">
                      <Code2
                        className="h-4 w-4 shrink-0 text-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono text-[11px] text-[#94A3B8]">
                        Web &amp; Software
                      </span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-3">
                      <ShieldCheck
                        className="h-4 w-4 shrink-0 text-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono text-[11px] text-[#94A3B8]">
                        Manual QA Focus
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Scroll-down indicator */}
        <div className="mt-14 flex justify-center sm:mt-16">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <span className="font-mono text-[11px] uppercase tracking-widest">
              Scroll
            </span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 bg-[#111827] transition-colors group-hover:border-[#3B82F6]/40"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
