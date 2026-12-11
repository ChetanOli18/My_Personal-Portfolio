import {
  ClipboardCheck,
  Code2,
  Database,
  FileSpreadsheet,
  Globe,
  Palette,
  Smartphone,
  Wrench,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { SKILL_CATEGORIES } from '../../data/portfolio';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { FadeIn } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';

const CATEGORY_ICONS: Record<string, ReactNode> = {
  programming: <Code2 className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />,
  web: <Globe className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />,
  mobile: <Smartphone className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />,
  databases: <Database className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />,
  testing: (
    <ClipboardCheck className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
  ),
  tools: <Wrench className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />,
  design: <Palette className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />,
  office: (
    <FileSpreadsheet className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
  ),
};

/**
 * Technical skills displayed in clean, grouped cards without fabricated skill bars.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/80 bg-[#0B1120] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="02 / Technical Skills"
            title="Tools, languages & capabilities"
            description="Technologies and practical tools applied across academic coursework, personal projects, and manual QA work."
          />
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, index) => (
            <FadeIn key={category.id} delay={index * 0.04}>
              <Card interactive className="flex h-full flex-col p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/25 bg-[#3B82F6]/10">
                    {CATEGORY_ICONS[category.id] ?? (
                      <Code2
                        className="h-4 w-4 text-[#3B82F6]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-[#F8FAFC]">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                  {category.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                  {category.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
