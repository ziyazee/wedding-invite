import { useEffect, useRef, useState } from "react";
import { companyWhatsAppURL, type InvitationData } from "../model";
import "./StudioColophon.css";

const FONT_URL = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400&display=swap";

/** "Designed by" close for templates that render their own footer; tint it with `--colophon-bg`. */
export default function StudioColophon({ details }: { details: InvitationData }) {
  const ref = useRef<HTMLElement>(null);
  const [failedLogo, setFailedLogo] = useState<string>();
  const name = details.companyName?.trim();
  const logo = details.companyLogo && details.companyLogo !== failedLogo ? details.companyLogo : undefined;
  const hasCompany = Boolean(details.companyLogo || name);

  useEffect(() => {
    if (document.querySelector("link[data-studio-colophon-font]")) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_URL;
    link.dataset.studioColophonFont = "";
    document.head.append(link);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const scroller = element.parentElement?.closest<HTMLElement>("[data-colophon-scroller]") ?? null;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.add("is-visible");
      observer.disconnect();
    }, { root: scroller, threshold: 0.6 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasCompany]);

  if (!hasCompany) return null;
  const whatsappURL = companyWhatsAppURL(details.companyPhone);
  const branding = logo
    ? <img className="studio-colophon__logo" src={logo} alt={name || "Invitation studio"} onError={() => setFailedLogo(logo)} />
    : <strong className="studio-colophon__name">{name}</strong>;

  return (
    <footer ref={ref} className="studio-colophon">
      <span className="studio-colophon__rule" aria-hidden="true" />
      <p className="studio-colophon__credit">
        <span>Designed by</span>
        {whatsappURL
          ? <a className="studio-colophon__link" href={whatsappURL} target="_blank" rel="noreferrer" aria-label={`Contact ${name || "company"} on WhatsApp`}>{branding}</a>
          : branding}
      </p>
    </footer>
  );
}
