import { useState } from "react";
import type { FooterColumn } from "./footerData";
import { IconChevron } from "./Icons";

/** Frosted-glass link grid. The shared liquid bubble (LiquidBubble) handles hover / choosing. */
export default function LiquidNavigation({ columns }: { columns: FooterColumn[] }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <nav className="ln" aria-label="Footer">
      <div className="ln-grid">
        {columns.map((col) => {
          const isOpen = open[col.title] ?? false;
          return (
            <div className="ln-col" key={col.title}>
              <button type="button" className="ln-head" aria-expanded={isOpen} onClick={() => setOpen((o) => ({ ...o, [col.title]: !isOpen }))}>
                <span>{col.title}</span><IconChevron size={16} />
              </button>
              <ul className="ln-list" data-open={isOpen}>
                {col.links.map((l) => <li key={l.label}><a href={l.href} className="ln-link">{l.label}</a></li>)}
              </ul>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
