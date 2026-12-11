import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { TIMELINE_ENTRIES } from '../../data/portfolio';
import type { TimelineEntry } from '../../types/portfolio';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { FadeIn } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';

function TimelineItem({
  entry,
  index,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  const isExperience = entry.type === 'experience';

  return (
    <FadeIn delay={index * 0.08}>
      <div className="relative pl-10 sm:pl-12">
        {/* Timeline node */}
        <div
          aria-hidden="true"
          className={`absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-full border ${
            isExperience
              ? 'border-[#3B82F6]/50 bg-[#3B82F6]/15 text-[#3B82F6]'
              : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
          }`}
        >
          {isExperience ? (
            <Briefcase className="h-4 w-4" />
          ) : (
            <GraduationCap className="h-4 w-4" />
          )}
        </div>

        <Card
          className={`relative overflow-hidden ${
            isExperience
              ? 'border-l-2 border-l-[#3B82F6]'
              : 'border-l-2 border-l-emerald-500/70'
          }`}
        >
          {/* Header row */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={isExperience ? 'accent' : 'default'}>
                  {isExperience ? 'Work Experience' : 'Education'}
                </Badge>
                {entry.duration && (
                  <span className="font-mono text-xs text-[#94A3B8]">
                    Duration: {entry.duration}
                  </span>
                )}
                {entry.status && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    {entry.status}
                  </span>
                )}
              </div>

              <h3 className="pt-1 text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                {entry.title}
              </h3>

              <p
                className={`text-sm font-medium ${
                  isExperience ? 'text-[#60A5FA]' : 'text-emerald-400'
                }`}
              >
                {entry.organization}
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-[#0B1120] px-2.5 py-1 font-mono text-xs text-[#94A3B8]">
              <Calendar className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
              <span>{entry.period}</span>
            </div>
          </div>

          {/* Academic & Location Metadata */}
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#94A3B8]">
            {entry.college && (
              <span className="inline-flex items-center gap-1.5">
                <Building2
                  className="h-3.5 w-3.5 text-[#64748B]"
                  aria-hidden="true"
                />
                <span>
                  College: <strong className="font-medium text-[#F8FAFC]">{entry.college}</strong>
                </span>
              </span>
            )}
            {entry.faculty && (
              <span className="inline-flex items-center gap-1.5">
                <span>
                  Faculty: <strong className="font-medium text-[#F8FAFC]">{entry.faculty}</strong>
                </span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                className="h-3.5 w-3.5 text-[#64748B]"
                aria-hidden="true"
              />
              <span>{entry.location}</span>
            </span>
          </div>

          {/* Details */}
          <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
            {entry.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
              >
                <span
                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                    isExperience ? 'bg-[#3B82F6]' : 'bg-emerald-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </FadeIn>
  );
}

/**
 * Vertical timeline showcasing visually distinct Work Experience and Education entries.
 */
export function EducationSection() {
  const experienceEntries = TIMELINE_ENTRIES.filter(
    (entry) => entry.type === 'experience',
  );
  const educationEntries = TIMELINE_ENTRIES.filter(
    (entry) => entry.type === 'education',
  );

  return (
    <section
      id="education"
      className="border-b border-slate-800/80 bg-[#0B1120] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="04 / Experience & Education"
            title="Work experience & academic background"
            description="Practical manual quality assurance exposure paired with an undergraduate degree in Computer Applications."
          />
        </FadeIn>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Work Experience Column */}
          <div>
            <FadeIn>
              <div className="mb-6 flex items-center gap-2.5">
                <Briefcase
                  className="h-4 w-4 text-[#3B82F6]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                  Work Experience
                </h3>
              </div>
            </FadeIn>

            <div className="relative space-y-6 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-slate-800">
              {experienceEntries.map((entry, index) => (
                <TimelineItem key={entry.id} entry={entry} index={index} />
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <FadeIn>
              <div className="mb-6 flex items-center gap-2.5">
                <GraduationCap
                  className="h-4 w-4 text-emerald-400"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  Education
                </h3>
              </div>
            </FadeIn>

            <div className="relative space-y-6 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-slate-800">
              {educationEntries.map((entry, index) => (
                <TimelineItem key={entry.id} entry={entry} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
