import { useEffect, useRef, useState } from "react";
import { SOCIAL_ICONS } from "./Icons";
import { FOOTER_COLUMNS, SOCIAL_LINKS } from "./footerData";
import type { FooterColumn, SocialLink } from "./footerData";
import "./BrinaFooter.css";

interface BrinaFooterProps {
  columns?: FooterColumn[];
  social?: SocialLink[];
  /** Follows the active site theme. */
  defaultTheme?: "evening" | "day";
  statusLabel?: string;
}

export default function BrinaFooter({
  columns = FOOTER_COLUMNS,
  social = SOCIAL_LINKS,
  defaultTheme = "evening",
  statusLabel = "Open for new projects",
}: BrinaFooterProps) {
  const [inView, setInView] = useState(typeof IntersectionObserver === "undefined");
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (inView || !root.current) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold: 0.1 });
    io.observe(root.current);
    return () => io.disconnect();
  }, [inView]);

  return (
    <footer ref={root} className="bf" data-theme={defaultTheme} data-in={inView}>
      <div className="bf-inner">
        <div className="bf-top">
          <div className="bf-brand">
            <a href="#home" className="bf-logo" aria-label="Brina home">
              <img src="/images/brina-emrald.png" alt="Brina" />
            </a>
            <p className="bf-description">Built on curiosity. Guided by purpose.</p>
          </div>

          <nav className="bf-links" aria-label="Footer navigation">
            {columns.flatMap((column) => column.links).map((link) => (
              <a key={link.label} href={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>

        <div className="bf-bar">
          <div className="bf-left">
            <span>© {new Date().getFullYear()} Brina</span>
            <span className="bf-status"><i aria-hidden="true" />{statusLabel}</span>
          </div>
          <div className="bf-right">
            <ul className="bf-social">
              {social.map(({ label, href, icon }) => {
                const Icon = SOCIAL_ICONS[icon];
                return (
                  <li key={label}>
                    <a href={href} aria-label={label} target="_blank" rel="noreferrer">
                      <Icon size={16} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
