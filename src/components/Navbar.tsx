"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/ranges";
export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  function close() {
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
          {navigation.map(([title, url]) => (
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
          ))}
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
