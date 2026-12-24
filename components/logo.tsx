export function Logo({ size = 23, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="180 150 1720 1720" fill="currentColor" aria-hidden="true" className={className}>
      <circle cx="420" cy="1628" r="190" />
      <circle cx="850" cy="1198" r="250" />
      <circle cx="1400" cy="648" r="365" fill="none" stroke="currentColor" strokeWidth="170" />
    </svg>
  );
}
