export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 24V8M8 24h16M14 24V14M20 24V11" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
