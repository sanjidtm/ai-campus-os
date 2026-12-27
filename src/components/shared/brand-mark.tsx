import { cn } from "@/lib/utils";

/**
 * Original geometric placeholder monogram for AI Campus OS prototype.
 * Explicitly NOT an official logo of the University of Calicut or IET.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-sm ring-1 ring-white/10",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 8L15.5 15H8.5L12 8Z"
          fill="#D6A84F"
        />
      </svg>
    </span>
  );
}
