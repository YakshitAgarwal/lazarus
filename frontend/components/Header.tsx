import Link from "next/link";

function BrandMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6 28V14a10 10 0 0 1 20 0v14Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M16 25v-7m0 0c0-2.8 1.7-4.4 4.4-4.4 0 2.8-1.6 4.4-4.4 4.4Zm0 2.2c0-2.1-1.4-3.4-3.6-3.4 0 2.1 1.3 3.4 3.6 3.4Z"
        stroke="#7fe5d0"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M3 28h26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="shell site-header__bar">
        <Link href="/" className="brand" aria-label="Lazarus, home">
          <BrandMark />
          <span>Lazarus</span>
        </Link>
        <nav aria-label="Primary">
          <Link href="/scan/demo" className="textlink">
            Watch a demo
          </Link>
        </nav>
      </div>
    </header>
  );
}
