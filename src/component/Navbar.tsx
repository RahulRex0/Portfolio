import Link from "next/link";

const navLinkStyle = {
  color: "inherit",
  cursor: "pointer",
  transition: "color 150ms ease, opacity 150ms ease",
} as const;

const navLinkClassName =
  "no-underline underline-offset-4 hover:text-neutral-300 hover:underline hover:opacity-80";

export default function Navbar() {
  return (
    <nav className="flex flex-wrap gap-x-3 gap-y-2 p-4 sm:gap-x-4" style={{ borderBottom: "1px solid #333" }}>
      <Link href="/" style={navLinkStyle} className={navLinkClassName}>
        Home
      </Link>
      <Link href="/projects" style={navLinkStyle} className={navLinkClassName}>
        Projects
      </Link>
      <Link href="/skills" style={navLinkStyle} className={navLinkClassName}>
        Skills
      </Link>
      <Link href="/contribution" style={navLinkStyle} className={navLinkClassName}>
        Contribution
      </Link>
      <Link href="/contact" style={navLinkStyle} className={navLinkClassName}>
        Contact
      </Link>
    </nav>
  );
}
