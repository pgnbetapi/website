"use client";

import { useState } from "react";
import { Profile } from "./profile";
import {
  LayoutDashboard,
  ChartNoAxesColumn,
  CalendarDays,
  Wallet,
  Megaphone,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import type { MemberSummary } from "./model";

const tabs = ["Overview", "My points", "Events", "Dues", "Announcements"];
const icons = [
  LayoutDashboard,
  ChartNoAxesColumn,
  CalendarDays,
  Wallet,
  Megaphone,
];

function Navigation({
  tab,
  select,
}: {
  tab: number;
  select: (i: number) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <aside>
      <div className="brand">
        <strong>ΦΓΝ</strong>
        <div>
          Phi Gamma Nu<small>Beta Pi Chapter</small>
        </div>
        <button
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav aria-label="Member portal" className={open ? "expanded" : ""}>
        {icons.map((Icon, i) => (
          <button
            key={tabs[i]}
            aria-pressed={tab === i}
            onClick={() => {
              select(i);
              setOpen(false);
            }}
          >
            <Icon size={19} />
            {tabs[i]}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default function Dashboard({ member }: { member: MemberSummary }) {
  const [tab, select] = useState(0);
  const { name, points, balance } = member;
  const all = !tab;
  return (
    <div className="portal">
      <Navigation tab={tab} select={select} />
      <main>
        <header>
          <b>{tabs[tab]}</b>
          <span>Preview</span>
          <Profile member={member} />
        </header>
        <div className="content">
          {all && (
            <div className="welcome">
              <small>Phi Gamma Nu &nbsp; / &nbsp; Beta Pi</small>
              <h1>{name ? "Welcome back, " + name : "Member portal"}</h1>
            </div>
          )}
          {(all || tab === 1) && (
            <section>
              <h2>
                Semester progress{" "}
                {all && (
                  <button onClick={() => select(1)}>
                    View points <ArrowRight />
                  </button>
                )}
              </h2>
              <div className="metrics">
                {points.map(({ category, earned, required }) => (
                  <div key={category}>
                    <div
                      className="progressDial"
                      style={{
                        background:
                          earned !== null && required !== null && required > 0
                            ? "conic-gradient(var(--red) " +
                              Math.min(100, (100 * earned) / required) +
                              "%, #f1efec 0)"
                            : "#f1efec",
                      }}
                    >
                      <b>{earned ?? "—"}</b>
                    </div>
                    <div>
                      {category}
                      <p>{required === null ? "—" : required + " required"}</p>
                    </div>
                  </div>
                ))}
              </div>
              {!all && points.every((point) => point.earned === null) && (
                <p className="line">Point totals are unavailable.</p>
              )}
            </section>
          )}
          <div className={all ? "columns" : ""}>
            {(all || tab === 2) && (
              <section>
                <h2>
                  Upcoming events{" "}
                  {all && (
                    <button onClick={() => select(2)}>
                      View all <ArrowRight />
                    </button>
                  )}
                </h2>
                <div className="grid justify-items-center py-10">
                  <CalendarDays className="mb-2 text-stone-400" size={32} />
                  <p>No upcoming events to display.</p>
                </div>
              </section>
            )}
            <div className="stack">
              {(all || tab === 3) && (
                <section>
                  <h2>
                    Chapter dues{" "}
                    {all && (
                      <button onClick={() => select(3)}>
                        Details <ArrowRight />
                      </button>
                    )}
                  </h2>
                  <div className="amount">
                    {balance === null ? "—" : "$" + balance.toFixed(2)}
                  </div>
                  <p>Outstanding balance</p>
                </section>
              )}
              {(all || tab === 4) && (
                <section>
                  <h2>
                    Announcements{" "}
                    {all && (
                      <button onClick={() => select(4)}>
                        View all <ArrowRight />
                      </button>
                    )}
                  </h2>
                  <p>No announcements to display.</p>
                </section>
              )}
            </div>
          </div>
          {all && (
            <footer className="photo-credit">
              <a href="https://commons.wikimedia.org/wiki/File:Foellinger_Auditorium_University_of_Illinois_at_Urbana-Champaign_from_mid-quad.jpg">
                Foellinger Auditorium from the Main Quad
              </a>{" "}
              by Beyond My Ken ·{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>{" "}
              · Cropped and shaded
            </footer>
          )}
        </div>
      </main>
    </div>
  );
}
