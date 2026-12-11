import {
  Code2,
  Languages,
  Network,
  Radio,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { AREAS_OF_INTEREST, LANGUAGES } from '../../data/portfolio';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { FadeIn } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';

const INTEREST_ICONS = {
  code: Code2,
  smartphone: Smartphone,
  shield: ShieldCheck,
  network: Network,
  radio: Radio,
} as const;

/**
 * Displays Areas of Interest and Spoken Languages in a balanced two-column layout.
 */
export function InterestsLanguagesSection() {
  return (
    <section
      id="interests"
      className="border-b border-slate-800/80 bg-[#111827] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="05 / Focus & Languages"
            title="Areas of interest & languages"
            description="Technical domains I actively explore alongside the languages I communicate in."
          />
        </FadeIn>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Areas of Interest */}
          <div className="lg:col-span-7">
            <FadeIn>
              <Card className="h-full bg-[#0B1120]">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                  Areas of Interest
                </h3>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {AREAS_OF_INTEREST.map((interest) => {
                    const Icon = INTEREST_ICONS[interest.icon];
                    return (
                      <li
                        key={interest.id}
                        className="flex items-center gap-3 rounded-lg border border-slate-800/90 bg-[#111827] px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/35"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#3B82F6]/25 bg-[#3B82F6]/10">
                          <Icon
                            className="h-4 w-4 text-[#3B82F6]"
                            aria-hidden="true"
                          />
                        </div>
                        <span>{interest.title}</span>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </FadeIn>
          </div>

          {/* Languages */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.08}>
              <Card className="h-full bg-[#0B1120]">
                <div className="flex items-center gap-2">
                  <Languages
                    className="h-4 w-4 text-[#3B82F6]"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                    Languages
                  </h3>
                </div>

                <ul className="mt-5 divide-y divide-slate-800/80 rounded-lg border border-slate-800/90 bg-[#111827]">
                  {LANGUAGES.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between px-4 py-3.5"
                    >
                      <span className="text-sm font-medium text-[#F8FAFC]">
                        {lang.name}
                      </span>
                      {lang.proficiency && (
                        <Badge variant="accent">{lang.proficiency}</Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
