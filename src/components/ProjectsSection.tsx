import {useState} from 'react';
import {ExternalLink, Globe, ShoppingBag} from 'lucide-react';
import {DEFAULT_PROJECTS, type ProjectSlot} from '../data/portfolioData';

function getDisplayHost(url: string): string {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    const path = parsed.pathname && parsed.pathname !== '/' ? parsed.pathname : '';
    return `${host}${path}`;
  } catch {
    return url;
  }
}

interface ProjectPreviewCardProps {
  project: ProjectSlot;
}

function ProjectPreviewCard({project}: ProjectPreviewCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const displayHost = getDisplayHost(project.liveUrl);
  const isDark = project.previewTheme === 'dark';

  return (
    <article className="group flex flex-col rounded-3xl border border-neutral-200/90 bg-white p-3.5 shadow-[0_14px_40px_-28px_rgba(0,0,0,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-28px_rgba(0,0,0,0.22)] sm:p-4">
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-[#f7f8f6]">
        <div className="flex items-center justify-between gap-3 border-b border-neutral-200 bg-white px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-[11px] text-[#52525b]">
            <Globe className="h-3 w-3 shrink-0 text-[#71717a]" aria-hidden="true" />
            <span className="truncate font-mono">{displayHost}</span>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.brandName} live website in a new tab`}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#52525b] transition-colors hover:bg-neutral-100 hover:text-[#111111]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Preview live website for ${project.brandName} (${project.name})`}
          className="relative block h-[270px] w-full overflow-hidden sm:h-[310px]"
          style={{backgroundColor: project.accentTint}}
        >
          {!imgFailed && project.previewImageUrl ? (
            <div className="h-full w-full overflow-hidden transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src={project.previewImageUrl}
                alt={`${project.brandName} – ${project.name} storefront preview`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`h-full w-full ${
                  project.previewImageClass || 'object-cover object-top'
                }`}
              />
            </div>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <ShoppingBag
                className={`h-7 w-7 ${isDark ? 'text-neutral-300' : 'text-[#52525b]'}`}
                aria-hidden="true"
              />
              <p
                className={`mt-2.5 font-serif text-2xl font-medium italic ${
                  isDark ? 'text-white' : 'text-[#111111]'
                }`}
              >
                {project.brandName}
              </p>
              <p
                className={`mt-1 text-xs ${
                  isDark ? 'text-neutral-300' : 'text-[#52525b]'
                }`}
              >
                {project.name}
              </p>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
            <div className="min-w-0">
              <p className="font-serif text-xl font-medium italic leading-tight text-white sm:text-2xl">
                {project.brandName}
              </p>
              <p className="mt-0.5 truncate text-xs text-white/85">
                {displayHost}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#111111] shadow-sm backdrop-blur-sm transition-colors group-hover:bg-[#c8ff66]">
              <span>Live Site</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </a>
      </div>

      <div className="flex flex-1 flex-col justify-between px-2 pb-1 pt-5">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52525b]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.workCompleted}</span>
          </div>

          <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#111111]">
            {project.name}
          </h3>
          <p className="mt-1.5 text-[14px] leading-relaxed text-[#52525b]">
            {project.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#111111] px-5 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#27272a]"
          >
            <span>Preview Live Website</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <span className="font-mono text-[11px] text-[#71717a]">
            {project.brandName}
          </span>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-anchor bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-serif text-base italic text-[#52525b]">
              Selected Works
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#111111]">
              Featured E-commerce Stores
            </h2>
          </div>

          <p className="max-w-md text-[14px] leading-relaxed text-[#52525b] md:text-right">
            Framed previews of e-commerce storefronts across fashion, jewelry,
            gadgets, and lifestyle. Select any card or button to open the live
            website directly.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {DEFAULT_PROJECTS.map((project) => (
            <ProjectPreviewCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
