import React from 'react'
import { FaGithub, FaExternalLinkAlt, FaStar, FaCodeBranch } from 'react-icons/fa'
import StackIcon from 'tech-stack-icons'
import Folder from './Folder'

const ACCENT_PALETTE = ['#ff8660', '#9a33ff', '#5badff']

const TECH_ICON_MAP = {
  aws: 'aws',
  'c++': 'c++',
  cpp: 'c++',
  docker: 'docker',
  fastapi: 'fastapi',
  git: 'git',
  'github-actions': 'github-actions',
  java: 'java',
  javascript: 'js',
  js: 'js',
  'next.js': 'nextjs2',
  nextjs: 'nextjs2',
  nodejs: 'nodejs',
  'node.js': 'nodejs',
  postgres: 'postgresql',
  postgresql: 'postgresql',
  prisma: 'prisma',
  python: 'python',
  react: 'react',
  reactjs: 'react',
  redis: 'redis',
  sqlite: 'sqlite',
  supabase: 'supabase',
  tailwind: 'tailwindcss',
  tailwindcss: 'tailwindcss',
  ts: 'typescript',
  typescript: 'typescript',
  vite: 'vitejs',
}

const ProjectCard = ({
  title,
  description,
  repoLink,
  liveLink,
  technologies = [],
  stars = 0,
  forks = 0,
  index = 0,
  compact = false,
}) => {
  const accentColor = ACCENT_PALETTE[index % ACCENT_PALETTE.length]
  const indexBadge = String(index + 1).padStart(2, '0')
  const primaryTech = technologies[0] || 'Project'
  const tabLabel = `${indexBadge} · ${primaryTech}`
  const techIcons = technologies
    .map(technology => ({
      label: technology,
      icon: TECH_ICON_MAP[technology.trim().toLowerCase()],
    }))
    .filter(technology => technology.icon)
    .filter((technology, index, list) =>
      list.findIndex(item => item.icon === technology.icon) === index
    )

  if (compact) {
    return (
      <article className="w-[82vw] max-w-[350px] shrink-0 snap-center">
        <div className="flex min-h-[285px] flex-col rounded-2xl border border-white/10 bg-[#0d1424]/95 p-5 shadow-[0_12px_36px_rgba(0,0,0,0.28)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="font-sans rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-300">
              {primaryTech}
            </span>
            <span className="font-sans text-[10px] tracking-wider text-gray-500">
              {indexBadge}
            </span>
          </div>

          <h3 className="PrimaryFont text-lg font-bold leading-snug text-white">
            <a
              href={repoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm transition-colors hover:text-[#ff9c7a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              {title}
            </a>
          </h3>
          <p className="font-sans mt-2 line-clamp-3 text-[13px] leading-relaxed text-gray-300">
            {description}
          </p>

          {techIcons.length > 0 && (
            <div
              role="list"
              aria-label="Project technologies"
              className="mt-4 flex min-h-8 items-center gap-3 overflow-hidden border-t border-white/10 pt-3"
            >
              {techIcons.slice(0, 6).map(({ label, icon }) => (
                <span
                  key={icon}
                  role="listitem"
                  aria-label={label}
                  title={label}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
                >
                  <StackIcon name={icon} variant="dark" className="h-6 w-6" />
                </span>
              ))}
            </div>
          )}

          <div className="font-sans mt-auto flex items-center justify-between gap-3 pt-4 text-xs">
            <div className="flex items-center gap-3 text-gray-300 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <FaStar size={12} className="text-amber-400/90" aria-hidden="true" />
                {stars ?? 0}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaCodeBranch size={12} className="text-sky-400/90" aria-hidden="true" />
                {forks ?? 0}
              </span>
            </div>
            <div className="flex items-center gap-4">
              {liveLink && (
                <a
                  href={liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo for ${title}`}
                  className="font-semibold text-gray-200 transition-colors hover:text-[#ff8660] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  Demo
                </a>
              )}
              <a
                href={repoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} repository`}
                className="font-semibold text-gray-200 transition-colors hover:text-[#ff8660] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                GitHub →
              </a>
            </div>
          </div>
        </div>
      </article>
    )
  }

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
          {techIcons.length > 0 && (
            <div
              role="list"
              aria-label="Project technologies"
              className="flex min-h-7 items-center gap-3 overflow-hidden"
            >
              {techIcons.slice(0, 6).map(({ label, icon }) => (
                <span
                  key={icon}
                  role="listitem"
                  aria-label={label}
                  title={label}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
                >
                  <StackIcon
                    name={icon}
                    variant="dark"
                    className="h-6 w-6"
                  />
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
