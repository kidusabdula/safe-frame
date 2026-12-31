/** The studio's mark and "Built by VersaLabs", linked to the studio. It takes the text colour, so it suits any footer. */
export function VersaLabsCredit({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://www.versalabs-studio.com"
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center gap-1.5 transition-opacity hover:opacity-80 ${className}`}
    >
      <svg viewBox="14 18 72 66" width="14" height="13" aria-hidden="true" fill="currentColor">
        <polygon points="14,18 36,18 50,43.67 50,84" opacity={0.6} />
        <polygon points="64,18 86,18 50,84 50,43.67" />
        <polygon points="50,43.67 57,30.84 50,59.67" opacity={0.3} />
      </svg>
      <span>Built by VersaLabs</span>
    </a>
  );
}
