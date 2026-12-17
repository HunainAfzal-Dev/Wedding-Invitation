"use client";

export function OrnamentalDivider({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3.5 ${className}`}
      aria-hidden={!label}
    >
      <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-[#C9A25B]/65 to-transparent" />
      {label ? (
          <span className="font-urdu-body text-xs sm:text-sm text-[#C9A25B] font-medium tracking-wide">
            {label}
          </span>
          ) : (
          <svg
            width="18"
            height="12"
            viewBox="0 0 24 14"
            fill="none"
            className="text-[#C9A25B]/80"
          >
            <path
              d="M12 1L14.5 7L12 13L9.5 7L12 1Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle cx="3" cy="7" r="1.2" fill="currentColor" />
            <circle cx="21" cy="7" r="1.2" fill="currentColor" />
          </svg>
      )}
          <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-[#C9A25B]/65 to-transparent" />
        </div>
      );
}
