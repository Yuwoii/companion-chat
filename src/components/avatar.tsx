/** Placeholder: a lamp instead of a face, until licensed photos exist. */
export function Avatar({ size = 40 }: { size?: number }) {
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" className="avatar-bg" />
      <path d="M11 21a9 9 0 0 1 18 0z" fill="#e9a23b" />
      <path d="M20 6v7M20 21v9M14 31h12" stroke="#f3efe6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
