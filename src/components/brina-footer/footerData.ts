export interface FooterLink { label: string; href: string }
export interface FooterColumn { title: string; links: FooterLink[] }
export type SocialIcon = "x" | "linkedin" | "github" | "instagram" | "youtube";
export interface SocialLink { label: string; href: string; icon: SocialIcon }

/** Swap placeholder hrefs for real routes as pages are built. */
export const FOOTER_COLUMNS: FooterColumn[] = [
  { title: "Product", links: [
    { label: "Overview", href: "#overview" },
    { label: "Our Products", href: "#products" },
    { label: "Features", href: "#features" },
    { label: "What’s New", href: "#whats-new" } ] },
  { title: "Company", links: [
    { label: "About Brina", href: "#about" },
    { label: "Our Approach", href: "#approach" },
    { label: "Our Work", href: "#work" },
    { label: "Contact", href: "#contact" } ] },
  { title: "Resources", links: [
    { label: "Documentation", href: "#docs" },
    { label: "Help Centre", href: "#help" },
    { label: "Insights", href: "#insights" },
    { label: "FAQs", href: "#faqs" } ] },
  { title: "Legal", links: [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
    { label: "Cookie Policy", href: "#cookies" } ] },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "X", href: "https://x.com/", icon: "x" },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/", icon: "github" },
  { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
  { label: "YouTube", href: "https://youtube.com/", icon: "youtube" },
];
