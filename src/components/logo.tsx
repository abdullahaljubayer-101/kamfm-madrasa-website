/** An eight-point star with an open book inside a gate. */
export function Logo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <g fill="#14315f">
        <rect x="11" y="11" width="42" height="42" />
        <rect x="11" y="11" width="42" height="42" transform="rotate(45 32 32)" />
      </g>
      <path d="M19 47V30c0-8 7-11 13-16 6 5 13 8 13 16v17z" fill="#fff" />
      <path d="M32 33c-3-2.6-6.6-3.4-10-3.2V43c3.4-.2 7 .6 10 3.2 3-2.6 6.6-3.4 10-3.2V29.8c-3.4-.2-7 .6-10 3.2z" fill="#f2a516" />
      <path d="M32 33v13" stroke="#14315f" strokeWidth="1.6" />
      <path d="M32 20l1.5 2.5 2.5 1.5-2.5 1.5L32 28l-1.5-2.5L28 24l2.5-1.5z" fill="#14315f" />
    </svg>
  );
}
