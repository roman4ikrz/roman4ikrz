/**
 * Soft progressive blur at the bottom edge — only the lower quarter,
 * barely-noticeable blur with a smooth fade upward.
 */
export default function BottomBlur() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[25vh]">
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: 'blur(0.5px)',
          WebkitBackdropFilter: 'blur(0.5px)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: 'blur(1.5px)',
          WebkitBackdropFilter: 'blur(1.5px)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 66%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 66%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: 'blur(2.5px)',
          WebkitBackdropFilter: 'blur(2.5px)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 38%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 38%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, color-mix(in srgb, var(--bg) 35%, transparent), transparent)',
        }}
      />
    </div>
  )
}
