import { Briefcase, GraduationCap, Layers, Network } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { Card } from '../ui/Card';
import { FadeIn } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';

const HIGHLIGHT_ICONS = [
  GraduationCap,
  Briefcase,
  Layers,
  Network,
] as const;

const NOTABLE_PROJECTS = [
  'DocVault – Secure Document Management App',
  'News Website with Content Management System',
  'House Rental Management System',
  'Parking Management System',
] as const;

/**
 * About Me section with readable editorial paragraphs, practical project overview,
 * and structured background highlights.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/80 bg-[#111827] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="01 / About Me"
            title="Background & practical experience"
            description="A BCA graduate from Tribhuvan University building practical software across web, mobile, databases, and manual quality assurance."
          />
        </FadeIn>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative Paragraphs */}
          <div className="space-y-5 lg:col-span-7">
            {PROFILE.bio.map((paragraph, index) => (
              <FadeIn key={index} delay={index * 0.05}>
                <p className="text-base leading-relaxed text-[#94A3B8]">
                  {paragraph}
                </p>
              </FadeIn>
            ))}

            <FadeIn delay={0.18}>
              <div className="pt-2">
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                  Key Projects Built
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {NOTABLE_PROJECTS.map((project) => (
                    <li
                      key={project}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-800/80 bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{project}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          {/* Structured Summary Card */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.1}>
              <Card className="bg-[#0B1120] p-0 overflow-hidden">
                <div className="border-b border-slate-800/90 px-5 py-3.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#3B82F6]">
                    Profile Snapshot
                  </p>
                </div>

                <div className="divide-y divide-slate-800/90">
                  {PROFILE.highlights.map((item, idx) => {
                    const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                    return (
                      <div
                        key={item.label}
                        className="flex items-start gap-3.5 px-5 py-4"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/25 bg-[#3B82F6]/10">
                          <Icon
                            className="h-4 w-4 text-[#3B82F6]"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-[#F8FAFC]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
