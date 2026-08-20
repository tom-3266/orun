export function BrandMark({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={className}
      style={{ display: "block" }}
    >
      <path d="M5.06 31.58 A20.4 20.4 0 1 1 42.94 31.58 Z" fill="var(--color-mkt-fg)" />
      <path d="M10.43 39.23 A20.4 20.4 0 0 0 37.57 39.23 Z" fill="var(--color-mkt-accent-deep)" />
    </svg>
  );
}
