import { NAV_ITEMS, PROFILE } from '../../data/portfolio';
import { SocialIcon } from '../ui/SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Professional footer with site navigation links, social profiles,
 * and dynamically generated copyright year.
 */
export function Footer() {
  return (
    <footer className="bg-[#111827]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div>
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-[#F8FAFC] hover:text-[#60A5FA] transition-colors"
          >
            {PROFILE.name}
          </a>
          <p className="mt-1 text-xs text-[#94A3B8]">
            {PROFILE.degree} · {PROFILE.university}
          </p>
          <p className="mt-0.5 text-xs text-[#94A3B8]">{PROFILE.location}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {PROFILE.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.platform === 'email' ? undefined : '_blank'}
              rel={social.platform === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={social.label}
              className="rounded-lg border border-slate-800 bg-[#0B1120] p-2 text-[#94A3B8] transition-colors hover:border-[#3B82F6]/40 hover:text-[#F8FAFC]"
            >
              <SocialIcon platform={social.platform} />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-5 text-center text-xs text-[#94A3B8]">
        © {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
      </div>
    </footer>
  );
}
