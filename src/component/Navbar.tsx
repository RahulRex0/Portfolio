"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contribution", label: "Open-Source Contributions" },
  { href: "/contact", label: "Contact" },
];

const navLinkStyle = {
  color: "inherit",
  cursor: "pointer",
  transition: "color 150ms ease, opacity 150ms ease",
} as const;

const navLinkClassName =
  "no-underline underline-offset-4 hover:text-neutral-300 hover:underline hover:opacity-80";

export default function Navbar() {
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Remember which page the menu was opened on, so it closes by itself as
  // soon as the route changes (tapping a link, or going back/forward).
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const isOpen = openedOn === pathname;
  const closeMenu = () => setOpenedOn(null);

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-10 bg-neutral-950 sm:static"
      style={{ borderBottom: "1px solid #333" }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          closeMenu();
          menuButtonRef.current?.focus();
        }
      }}
    >
      {/* Phone-only bar: name on the left, menu button on the right */}
      <div className="flex items-center justify-between px-4 sm:hidden">
        <Link href="/" onClick={closeMenu} className="py-4 font-semibold">
          Rahul Rex
        </Link>
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="nav-links"
          onClick={() => setOpenedOn(isOpen ? null : pathname)}
          className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-lg active:bg-neutral-800"
        >
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {isOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* One set of links: a tap-to-open list on phones, a row from `sm` up */}
      <div
        id="nav-links"
        className={`${
          isOpen ? "flex" : "hidden"
        } flex-col px-4 pb-2 sm:flex sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-2 sm:p-4`}
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={closeMenu}
            aria-current={pathname === href ? "page" : undefined}
            style={navLinkStyle}
            className={`${navLinkClassName} py-3 max-sm:aria-[current=page]:font-semibold sm:py-0`}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
