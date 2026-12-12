type CarouselControlsProps = {
  label: string;
  previousLabel: string;
  nextLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  variant?: "gold" | "white";
  controlsId?: string;
  disabled?: boolean;
  className?: string;
};

function Arrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "previous" ? (
        <path d="m14 5-7 7 7 7" />
      ) : (
        <path d="m10 5 7 7-7 7" />
      )}
    </svg>
  );
}

export default function CarouselControls({
  label,
  previousLabel,
  nextLabel,
  onPrevious,
  onNext,
  variant = "gold",
  controlsId,
  disabled = false,
  className = "",
}: CarouselControlsProps) {
  const variantStyles = {
    gold: "bg-[#f9a72b] hover:bg-[#ffc455]",
    white: "bg-white hover:bg-[#f9a72b]",
  } satisfies Record<NonNullable<CarouselControlsProps["variant"]>, string>;
  const buttonClassName = `flex size-12 items-center justify-center text-black transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:size-14 ${variantStyles[variant]}`;

  return (
    <div
      className={`flex gap-[1px] ${className}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={disabled}
        aria-label={previousLabel}
        aria-controls={controlsId}
        className={buttonClassName}
      >
        <Arrow direction="previous" />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        aria-label={nextLabel}
        aria-controls={controlsId}
        className={buttonClassName}
      >
        <Arrow direction="next" />
      </button>
    </div>
  );
}
