import React, { useCallback, useRef } from 'react'

const SHEET_ACCENTS = [
  { border: 'rgba(91, 173, 255, 0.65)', label: 'metrics' },
  { border: 'rgba(154, 51, 255, 0.72)', label: 'stack' },
  { border: 'rgba(255, 134, 96, 0.85)', label: 'README.md' },
]

/**
 * Interactive dark-glass 4:3 folder shell matching the portfolio's obsidian,
 * warm orange, and violet spotlight aesthetic.
 */
const Folder = ({
  tabLabel = 'PROJECT',
  accentColor = '#ff8660',
  peekLabels,
  className = '',
  children,
}) => {
  const folderRef = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const el = folderRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }, [])

  const handleMouseEnter = useCallback(() => {
    folderRef.current?.style.setProperty('--spot-opacity', '1')
  }, [])

  const handleMouseLeave = useCallback(() => {
    folderRef.current?.style.setProperty('--spot-opacity', '0')
  }, [])

  const sheets = SHEET_ACCENTS.map((sheet, idx) => ({
    ...sheet,
    label: peekLabels?.[idx] ?? sheet.label,
  }))

  return (
    <div
      ref={folderRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        '--mx': '50%',
        '--my': '50%',
        '--spot-opacity': '0',
      }}
      className={`group relative aspect-[4/3] w-full select-none pt-3 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`.trim()}
    >
      {/* Ambient hover aura underneath folder */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-3xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-60 group-focus-within:opacity-60 motion-reduce:transition-none"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(255, 134, 96, 0.18), rgba(154, 51, 255, 0.12) 55%, transparent 78%)',
        }}
      />

      {/* Folder structure container */}
      <div className="relative h-full w-full">
        {/* Top-left Folder Tab (kept above peeking sheets so label stays unobstructed) */}
        <div className="relative z-20 flex items-end">
          <div className="relative inline-flex h-7 max-w-[65%] items-center gap-2 rounded-t-xl border border-b-0 border-white/15 bg-[#16161d] px-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-300 group-hover:border-white/25 group-hover:bg-[#1b1b24]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{
                backgroundColor: accentColor,
                boxShadow: `0 0 8px ${accentColor}`,
              }}
            />
            <span className="font-sans truncate text-[11px] font-semibold tracking-[0.12em] text-gray-200 uppercase">
              {tabLabel}
            </span>
          </div>

          {/* Smooth curved SVG shoulder joining tab to back pocket */}
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="-ml-px h-5 w-5 shrink-0 text-[#16161d] transition-colors duration-300 group-hover:text-[#1b1b24]"
            fill="currentColor"
          >
            <path d="M0 0 C6 0 10 20 20 20 L0 20 Z" />
            <path
              d="M0 0.5 C6 0.5 10 19.5 20 19.5"
              fill="none"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Back Folder Plate (holds peeking sheets) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-7 bottom-0 z-0 rounded-2xl rounded-tl-none border border-white/10 bg-[#0b0b0f]"
        />

        {/* Peeking File Sheets tucked behind tab & front cover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-3 left-[40%] top-2.5 bottom-8 z-10"
        >
          {/* Back sheet (cool blue accent) */}
          <div
            className="absolute inset-x-3 top-0.5 h-16 origin-bottom rounded-t-lg border border-white/12 bg-[#171b26] px-2.5 pt-1 shadow-md transition-transform duration-300 ease-out group-hover:-translate-y-2.5 group-hover:-rotate-2 group-focus-within:-translate-y-2.5 group-focus-within:-rotate-2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-0"
            style={{ borderTop: `2px solid ${sheets[0].border}` }}
          >
            <span className="font-mono block truncate text-right text-[9px] tracking-wider text-sky-200/75">
              {sheets[0].label}
            </span>
          </div>

          {/* Middle sheet (violet accent) */}
          <div
            className="absolute inset-x-1 top-2 h-16 origin-bottom rounded-t-lg border border-white/14 bg-[#1b1826] px-2.5 pt-1 shadow-md transition-transform duration-300 ease-out group-hover:-translate-y-3 group-hover:rotate-[1.75deg] group-focus-within:-translate-y-3 group-focus-within:rotate-[1.75deg] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-0"
            style={{ borderTop: `2px solid ${sheets[1].border}` }}
          >
            <span className="font-mono block truncate text-left text-[9px] tracking-wider text-purple-200/80">
              {sheets[1].label}
            </span>
          </div>

          {/* Front sheet (warm orange accent) */}
          <div
            className="absolute inset-x-5 top-3.5 h-16 origin-bottom rounded-t-lg border border-white/15 bg-[#211c1c] px-2.5 pt-1 shadow-lg transition-transform duration-300 ease-out group-hover:-translate-y-4 group-focus-within:-translate-y-4 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
            style={{ borderTop: `2px solid ${sheets[2].border}` }}
          >
            <span className="font-mono block truncate text-center text-[9px] font-medium tracking-wider text-orange-200/90">
              {sheets[2].label}
            </span>
          </div>
        </div>

        {/* Front Glassmorphic Folder Cover */}
        <div className="relative z-30 mt-0.5 h-[calc(100%-1.875rem)] w-full overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#17171e]/96 via-[#111116]/98 to-[#0c0c10] shadow-[0_-10px_24px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl transition-colors duration-300 group-hover:border-white/25 group-focus-within:border-orange-400/40">
          {/* Cursor-tracking radial spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
            style={{
              opacity: 'var(--spot-opacity)',
              background:
                'radial-gradient(420px circle at var(--mx) var(--my), rgba(255, 134, 96, 0.14), rgba(154, 51, 255, 0.08) 45%, transparent 72%)',
            }}
          />

          {/* Subtle top-edge warm glint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Folder pocket interior content */}
          <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-5">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Folder
