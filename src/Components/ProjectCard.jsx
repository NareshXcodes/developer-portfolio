import React from 'react'
import { FaGithub, FaExternalLinkAlt, FaStar, FaCodeBranch } from 'react-icons/fa'
import Folder from './Folder'

const ACCENT_PALETTE = ['#ff8660', '#9a33ff', '#5badff']

const ProjectCard = ({
  title,
  description,
  repoLink,
  liveLink,
  technologies = [],
  stars = 0,
  forks = 0,
  index = 0,
}) => {
  const accentColor = ACCENT_PALETTE[index % ACCENT_PALETTE.length]
  const indexBadge = String(index + 1).padStart(2, '0')
  const primaryTech = technologies[0] || 'Project'
  const tabLabel = `${indexBadge} · ${primaryTech}`

  return (
    <article className="w-full min-w-0">
      <Folder
        tabLabel={tabLabel}
        accentColor={accentColor}
        peekLabels={[
          `${stars ?? 0}★ · ${forks ?? 0} forks`,
          technologies[1] || technologies[0] || 'source',
          'README.md',
        ]}
      >
        {/* Top Row: Clear Title + Accessible Action Buttons */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="PrimaryFont min-w-0 flex-1 text-lg sm:text-[19px] xl:text-[21px] font-bold leading-snug tracking-wide text-white">
            <a
              href={repoLink}
              target="_blank"
              rel="noopener noreferrer"
              title={title}
              className="line-clamp-2 rounded-sm text-white transition-colors duration-200 hover:text-[#ff9c7a] group-hover:text-[#ff9c7a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              {title}
            </a>
          </h3>

          <div className="flex shrink-0 items-center gap-1.5">
            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo for ${title}`}
                title="Live Demo"
                className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-gray-300 transition-colors duration-200 before:absolute before:-inset-1.5 hover:border-orange-400/50 hover:bg-orange-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <FaExternalLinkAlt size={12} />
              </a>
            )}
            <a
              href={repoLink}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Repository"
              aria-label={`Open ${title} GitHub repository`}
              className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-gray-300 transition-colors duration-200 before:absolute before:-inset-1.5 hover:border-orange-400/50 hover:bg-orange-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <FaGithub size={15} />
            </a>
          </div>
        </div>

        {/* Middle: High-Contrast Readable Description */}
        <p className="font-sans mt-2 line-clamp-2 sm:line-clamp-3 text-[13px] sm:text-sm leading-relaxed text-gray-300">
          {description}
        </p>

        {/* Bottom: Single-Row Tech Stack Badges + Stats & Repo CTA */}
        <div className="mt-auto flex flex-col gap-2.5 pt-2">
          {technologies.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-hidden">
              {technologies.slice(0, 3).map((tech, i) => (
                <span
                  key={`${tech}-${i}`}
                  title={tech}
                  className="font-sans max-w-[170px] shrink-0 truncate rounded-md border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-gray-200 transition-colors duration-200 group-hover:border-white/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-white/10 pt-2 font-sans text-xs">
            <div className="flex items-center gap-3.5 text-gray-300 tabular-nums">
              <span className="inline-flex items-center gap-1.5 transition-colors duration-200 group-hover:text-amber-300">
                <FaStar size={12} className="text-amber-400/90" aria-hidden="true" />
                <span>{stars ?? 0}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 transition-colors duration-200 group-hover:text-sky-300">
                <FaCodeBranch size={12} className="text-sky-400/90" aria-hidden="true" />
                <span>{forks ?? 0}</span>
              </span>
            </div>

            <a
              href={repoLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} repository`}
              className="relative inline-flex items-center gap-1.5 rounded-sm font-semibold uppercase tracking-wider text-[11px] text-gray-200 transition-colors duration-200 before:absolute before:-inset-2 hover:text-[#ff8660] group-hover:text-[#ff8660] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <span>Open Repo</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </Folder>
    </article>
  )
}

export default ProjectCard
