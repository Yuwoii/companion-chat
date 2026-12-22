import Link from "next/link";

export function PageHeader({ title }: { title: string }) {
  return (
    <header>
      <Link href="/" aria-label="Back to the chat">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </Link>
      <h1>{title}</h1>
    </header>
  );
}
