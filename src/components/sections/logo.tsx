export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className ?? "h-8 w-8"} aria-hidden="true">
      {/* A rounded-square mark with a sunrise: no circle, so it reads flat next
          to the wordmark instead of like a compressed dot. */}
      <rect x="2" y="2" width="28" height="28" rx="9" fill="#0f6b4f" />
      <path d="M9 21a7 7 0 0 1 14 0Z" fill="#ffffff" />
      <rect x="9" y="21" width="14" height="2" rx="1" fill="#ffffff" />
    </svg>
  );
}