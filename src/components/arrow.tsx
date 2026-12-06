export function Arrow({ direction = "up" }: { direction?: "up" | "down" }) {
  return (
    <svg className="arrow-icon" data-direction={direction} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
