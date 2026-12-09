import React, { useEffect, useRef, useState } from 'react'
import ProjectCard from '../Components/ProjectCard'

const PROJECTS = [
  'ArchTrack',
  'Personal-Finance-Manager-API',
  'developer-portfolio'
]

const FALLBACK_PROJECTS = [
  {
    name: 'ArchTrack',
    title: 'ArchTrack',
    description: 'A collaborative platform for documenting, reviewing, voting on, and tracking software architecture decisions across engineering teams.',
    repoLink: 'https://github.com/NareshXcodes/ArchTrack',
    liveLink: '',
    technologies: ['Python', 'architecture-decision-records', 'fastapi'],
    stars: 0,
    forks: 0,
  },
  {
    name: 'Personal-Finance-Manager-API',
    title: 'Personal Finance Manager API',
    description: 'Backend API for a personal finance manager application, built with a focus on clear and maintainable service boundaries.',
    repoLink: 'https://github.com/NareshXcodes/Personal-Finance-Manager-API',
    liveLink: '',
    technologies: ['Python'],
    stars: 0,
    forks: 0,
  },
  {
    name: 'developer-portfolio',
    title: 'Developer Portfolio',
    description: 'Modern, responsive portfolio website built with React and Vite to showcase projects and engineering experience.',
    repoLink: 'https://github.com/NareshXcodes/developer-portfolio',
    liveLink: '',
    technologies: ['JavaScript', 'React', 'Tailwind CSS'],
    stars: 0,
    forks: 0,
  },
]

const Project = () => {
  const containerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [projects, setProjects] = useState(FALLBACK_PROJECTS)
  const [fetchError, setFetchError] = useState(false)

  useEffect(() => {
    if (!isVisible) return undefined

    const controller = new AbortController()

    Promise.allSettled(
      PROJECTS.map(async (repoName) => {
        const response = await fetch(
          `https://api.github.com/repos/NareshXcodes/${repoName}`,
          { signal: controller.signal }
        )
        if (!response.ok) {
          throw new Error(`GitHub returned ${response.status} for ${repoName}`)
        }
        return response.json()
      })
    ).then((results) => {
      if (controller.signal.aborted) return

      const fetchedProjects = new Map(
        results
          .filter(result => result.status === 'fulfilled' && result.value?.name)
          .map(result => {
            const repo = result.value
            const fallback = FALLBACK_PROJECTS.find(p => p.name === repo.name)
            return [repo.name, {
              name: repo.name,
              title: fallback?.title || repo.name.replace(/[-_]/g, ' '),
              description: repo.description || fallback?.description || 'No description available.',
              repoLink: repo.html_url,
              liveLink: repo.homepage || '',
              technologies: [repo.language, ...(repo.topics || [])].filter(Boolean),
              stars: repo.stargazers_count,
              forks: repo.forks_count,
            }]
          })
      )

      setFetchError(fetchedProjects.size !== PROJECTS.length)
      setProjects(FALLBACK_PROJECTS.map(project => fetchedProjects.get(project.name) || project))
    })

    return () => controller.abort()
  }, [isVisible])

  useEffect(() => {
    if (typeof window === 'undefined' || isVisible) return
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-gradient-to-br from-[#0a0a0a] via-[#111114] to-[#0a0a0a] border-t border-white/5"
    >
      {/* Subtle section atmosphere matching portfolio palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(255,134,96,0.06),rgba(154,51,255,0.04)_45%,transparent_75%)]"
      />

      <div className="relative w-full overflow-hidden px-4 pt-20 pb-16 sm:px-8 sm:pt-24 sm:pb-24">
        {/* Section Header */}
        <div className="relative z-10 mx-auto mb-10 max-w-7xl px-4 text-center sm:mb-14">
          <p className="SecondaryFont text-xs tracking-[0.25em] text-gray-400 uppercase mb-2">
            Handcrafted Works
          </p>
          <h1 className="PrimaryFont OrangeGradient text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            PROJECTS
          </h1>
          <div className="w-16 h-px bg-white/10 mx-auto mt-4 mb-3" />
          <p className="text-gray-300/90 text-sm sm:text-base max-w-xl mx-auto SecondaryFont leading-relaxed">
            Featured applications &amp; backend systems built with modern scalability.
          </p>
          {fetchError && (
            <p className="mt-3 font-sans text-xs text-gray-400" role="status">
              Some GitHub project details could not be loaded. Showing saved project information.
            </p>
          )}
        </div>

        {/* Responsive 4:3 Project Folder Grid */}
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div
            role="region"
            aria-label="Featured projects"
            className="project-carousel hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden px-4 pb-4 touch-pan-x overscroll-x-contain md:hidden"
          >
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.name || idx}
                compact
                index={idx}
                title={project.title}
                description={project.description}
                repoLink={project.repoLink}
                liveLink={project.liveLink}
                technologies={project.technologies}
                stars={project.stars}
                forks={project.forks}
              />
            ))}
          </div>

          <div className="hidden grid-cols-1 gap-6 md:grid md:grid-cols-2 md:gap-7 xl:grid-cols-3 xl:gap-8">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.name || idx}
                index={idx}
                title={project.title}
                description={project.description}
                repoLink={project.repoLink}
                liveLink={project.liveLink}
                technologies={project.technologies}
                stars={project.stars}
                forks={project.forks}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://github.com/NareshXcodes?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-gray-200 transition-colors duration-200 hover:border-orange-400/40 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <span>View all repositories on GitHub</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Project
