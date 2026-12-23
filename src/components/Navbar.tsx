"use client";
import Link from "@/components/SiteLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { navigation } from "@/data/ranges";
export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const [company, setCompany] = useState(false);
  function close() {
    setCompany(false);
    setOpen(false);
  }
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className="wrap bar">
        <Link href="/" onClick={close}>
          <Image
            src="/images/skg-pharma-logo.webp"
            width={190}
            height={54}
            className="logo"
            alt="SKG Pharma home"
            preload
          />
        </Link>
        <nav aria-label="Main" className={open ? "expanded" : ""}>
          {navigation
            .filter(([, url]) => url !== "/board")
            .map(([title, url]) =>
              url === "/about-us" ? (
                <div
                  key={url}
                  className="company-menu"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget))
                      setCompany(false);
                  }}
                >
                  <button
                    type="button"
                    className={
                      path === "/board" || path === url ? "company-active" : ""
                    }
                    aria-expanded={company}
                    aria-controls="company-links"
                    onClick={() => setCompany(!company)}
                  >
                    Company <ChevronDown size={16} />
                  </button>
                  <div id="company-links" hidden={!company}>
                    {navigation
                      .filter(([, href]) => href === url || href === "/board")
                      .map(([name, href]) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={close}
                          aria-current={path === href ? "page" : undefined}
                        >
                          {name}
                          <ArrowUpRight size={16} />
                        </Link>
                      ))}
                  </div>
                </div>
              ) : (
                <div key={url}>
                  <Link
                    aria-current={
                      path === url ||
                      (url === "/products" && path.startsWith("/products/"))
                        ? "page"
                        : undefined
                    }
                    href={url}
                    onClick={close}
                  >
                    {title}
                  </Link>
                </div>
              ),
            )}
        </nav>
        <Link href="/contact-us" className="action" onClick={close}>
          Contact us <ArrowUpRight size={19} />
        </Link>
        <button
          className="toggle"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
