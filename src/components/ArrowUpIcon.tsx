export default function ArrowUpIcon({ slot }: { slot?: string }) {
  return (
    <svg
      slot={slot}
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
    >
      <path d="M12 7.5 18.5 14l-1.4 1.4-5.1-5.1-5.1 5.1L5.5 14 12 7.5Z" />
    </svg>
  );
}
