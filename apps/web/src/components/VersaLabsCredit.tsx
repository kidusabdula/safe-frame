/** The studio's mark and "Built by VersaLabs", linked to the studio. The mark keeps the brand kit's paths and colours. */
export function VersaLabsCredit({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://www.versalabs-studio.com"
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center gap-1.5 transition-opacity hover:opacity-80 ${className}`}
    >
      <svg viewBox="14 18 72 66" width="16" height="15" aria-hidden="true">
        <polygon points="14,18 36,18 50,43.67 50,84" className="fill-[#52525B] dark:fill-[#A1A1AA]" />
        <polygon points="64,18 86,18 50,84 50,43.67" className="fill-[#0D0D0F] dark:fill-[#FAFAFA]" />
        <polygon points="50,43.67 57,30.84 50,59.67" className="fill-[#A1A1AA] dark:fill-[#52525B]" />
      </svg>
      <span>Built by VersaLabs</span>
    </a>
  );
}
