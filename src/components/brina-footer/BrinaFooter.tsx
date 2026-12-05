import { useEffect, useRef, useState } from "react";
import LiquidGlassContainer from "./LiquidGlassContainer";
import LiquidNavigation from "./LiquidNavigation";
import BrinaNewsletter from "./BrinaNewsletter";
import type { SubscribeHandler } from "./BrinaNewsletter";
import BrinaWordmark from "./BrinaWordmark";
import { IconSun, SOCIAL_ICONS } from "./Icons";
import { FOOTER_COLUMNS, SOCIAL_LINKS } from "./footerData";
import type { FooterColumn, SocialLink } from "./footerData";
import "./BrinaFooter.css";
import "./liquid-effects.css";

interface BrinaFooterProps {
  columns?: FooterColumn[];
  social?: SocialLink[];
  onSubscribe?: SubscribeHandler;
  /** The footer is transparent glass: it shows whatever sits behind it. */
  defaultTheme?: "evening" | "day";
  statusLabel?: string;
}

export default function BrinaFooter({
  columns = FOOTER_COLUMNS, social = SOCIAL_LINKS, onSubscribe, defaultTheme = "evening", statusLabel = "Open for new projects",
}: BrinaFooterProps) {
  const [theme, setTheme] = useState(defaultTheme);
  const [inView, setInView] = useState(typeof IntersectionObserver === "undefined");
  const root = useRef<HTMLElement>(null);
  const evening = theme === "evening";

  useEffect(() => {
    if (inView || !root.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(root.current);
    return () => io.disconnect();
  }, [inView]);

  return (
    <footer ref={root} className="bf" data-theme={theme} data-in={inView}>
      <div className="bf-inner">
        <LiquidGlassContainer>
          <div className="bf-top">
            <div className="bf-brand">
              <a href="/" className="bf-logo" aria-label="Brina home"><span className="bf-gem" aria-hidden="true">B</span>
                   Brina Authenticity</a>
            <h2 className="bf-headline">Beyond the ordinary.</h2>
            <p className="bf-description">
              Thoughtful ideas, intentional design and digital experiences
              built to make a difference.
            </p>
            <BrinaNewsletter onSubscribe={onSubscribe} />
            <p className="bf-fine">
              Stay connected with Brina.
            </p>
            </div>
            <LiquidNavigation columns={columns} />
          </div>

          <div className="bf-bar">
            <div className="bf-left">
              <span>© {new Date().getFullYear()} Brina Authenticity</span>
              <span className="bf-status"><i aria-hidden="true" />{statusLabel}</span>
            </div>
            <div className="bf-right">
              <ul className="bf-social">
                {social.map(({ label, href, icon }) => {
                  const Icon = SOCIAL_ICONS[icon];
                  return <li key={label}><a href={href} aria-label={label} target="_blank" rel="noreferrer"><Icon size={16} /></a></li>;
                })}
              </ul>
              <div className="bf-themebox">
                <span>{evening ? "Evening" : "Day"}</span>
                <button type="button" role="switch" aria-checked={evening} aria-label="Evening theme" className="bf-switch"
                  onClick={() => setTheme(evening ? "day" : "evening")}>
                  <i className="bf-knob"><IconSun size={14} /></i>
                </button>
              </div>
            </div>
          </div>

          <BrinaWordmark />
        </LiquidGlassContainer>
      </div>
    </footer>
  );
}
