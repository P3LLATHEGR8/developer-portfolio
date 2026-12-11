export default function ArrowIcon({
  direction = "up-right",
  className = "h-3.5 w-3.5",
}: {
  direction?: "up-right" | "down" | "left";
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {direction === "down" ? (
        <path d="M12 4v16m0 0 7-7m-7 7-7-7" />
      ) : direction === "left" ? (
        <path d="M19 12H5m0 0 7 7m-7-7 7-7" />
      ) : (
        <path d="M7 17 17 7M7 7h10v10" />
      )}
    </svg>
  );
}
