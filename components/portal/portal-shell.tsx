import { LayoutDashboard, Users } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

// Same look as the /dashboard shell (styles live in app/dashboard/portal.css).
// The dashboard's own nav switches tabs with client state; pages that are
// real routes need links, so this shell is separate and server-rendered.
const LINKS = [
  { id: "overview", href: "/dashboard", label: "Overview", Icon: LayoutDashboard },
  { id: "committees", href: "/committees", label: "Committees", Icon: Users },
] as const;

export type PortalPage = (typeof LINKS)[number]["id"];

export function PortalShell({
  active,
  title,
  children,
}: {
  active: PortalPage;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="portal">
      <aside>
        <div className="brand">
          <strong>ΦΓΝ</strong>
          <div>
            Phi Gamma Nu<small>Beta Pi Chapter</small>
          </div>
        </div>
        {/* "expanded" keeps the links visible on small screens too. */}
        <nav aria-label="Member portal" className="expanded">
          {LINKS.map(({ id, href, label, Icon }) => (
            <Link
              key={id}
              href={href}
              aria-current={id === active ? "page" : undefined}
            >
              <Icon size={19} />
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main>
        <header>
          <b>{title}</b>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
