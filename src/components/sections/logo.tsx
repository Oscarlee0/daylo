export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className ?? "h-8 w-8"} aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#0f6b4f" />
      <path d="M6 20a10 10 0 0 1 20 0Z" fill="#ffffff" />
      <rect x="6" y="20" width="20" height="2" fill="#ffffff" />
    </svg>
  );
}
