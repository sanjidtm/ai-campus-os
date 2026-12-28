import { cn } from "@/lib/utils";

/**
 * Original geometric placeholder monogram created solely for the AI Campus OS prototype.
 * NOT an official crest or emblem of the University of Calicut or IET.
 */
export function IetMonogram({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors",
        inverted
          ? "border-[#E0B45B]/60 bg-white/10 text-white"
          : "border-[#8C1515]/25 bg-[#8C1515] text-white dark:border-[#D44D4D]/40 dark:bg-[#8C1515]",
        className
      )}
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
      >
        {/* Minimalist architectural shield-arch outline */}
        <path
          d="M6 27V11.5L18 6L30 11.5V27"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.88"
        />
        <path
          d="M6 27H30"
          stroke="#E0B45B"
          strokeWidth="2"
        />
        {/* Clean serif-inspired geometric monogram "I · E · T" pillar motif */}
        <line x1="12" y1="14" x2="12" y2="23.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 14H20.5M16 18.75H19.7M16 23.5H20.5M16 14V23.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M22.5 14H27.5M25 14V23.5" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="18" cy="10.2" r="1.4" fill="#E0B45B" />
      </svg>
    </div>
  );
}
