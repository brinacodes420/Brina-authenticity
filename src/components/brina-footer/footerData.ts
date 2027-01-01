export interface FooterLink { label: string; href: string }
export interface FooterColumn { title: string; links: FooterLink[] }
export type SocialIcon = "x" | "linkedin" | "github" | "instagram" | "youtube";
export interface SocialLink { label: string; href: string; icon: SocialIcon }

/** Swap placeholder hrefs for real routes as pages are built. */
export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "",
    links: [
      { label: "About Brina", href: "#about" },
      { label: "Our Approach", href: "#approach" },
      { label: "Our Work", href: "#work" },
      { label: "Contact", href: "#contact" },
      { label: "FAQs", href: "#faqs" },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "X", href: "https://x.com/", icon: "x" },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/", icon: "github" },
  { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
  { label: "YouTube", href: "https://youtube.com/", icon: "youtube" },
];
