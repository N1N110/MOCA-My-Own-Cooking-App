export function Icon({ name, big }: { name: string; big?: boolean }) {
  return (
    <svg className={big ? "i big" : "i"} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
