"use client";

import Link, { useLinkStatus } from "next/link";
import type { ComponentProps } from "react";
import { createPortal } from "react-dom";

function NavigationProgress() {
  const { pending } = useLinkStatus();

  return pending
    ? createPortal(
        <div className="navigation-progress" role="status">
          <span className="sr-only">Loading page…</span>
        </div>,
        document.body,
      )
    : null;
}

export default function SiteLink({
  children,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link {...props}>
      {children}
      <NavigationProgress />
    </Link>
  );
}
