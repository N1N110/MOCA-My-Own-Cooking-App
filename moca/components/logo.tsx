// The M is two arches with a fork between them, the O is a plate, and the A repeats the arch.
export function Logo() {
  return (
    <svg className="logo-w" viewBox="0 0 378 106" aria-hidden="true">
      <path d="M10 92V34a20 20 0 0 1 40 0a20 20 0 0 1 40 0V92" />
      <g className="sp">
        <path d="M50 40V72" />
        <path className="tines" d="M34 94V79a16 13 0 0 1 32 0V94M50 68V94" />
      </g>
      <circle cx="156" cy="53" r="39" />
      <circle className="well" cx="156" cy="53" r="21" />
      <path d="M282 25.500a39 39 0 1 0 0 55" />
      <path d="M306 92V46a32 32 0 0 1 64 0V92M306 66h64" />
    </svg>
  );
}
