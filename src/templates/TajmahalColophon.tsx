import { useEffect, useRef, useState } from "react";
import type { InvitationData } from "../invitations/model";

const FONT_URL = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400&display=swap";

export default function TajmahalColophon({ details }: { details: InvitationData }) {
  const ref = useRef<HTMLElement>(null);
  const [failedLogo, setFailedLogo] = useState<string>();
  const name = details.companyName?.trim();
  const logo = details.companyLogo && details.companyLogo !== failedLogo ? details.companyLogo : undefined;
  const hasCompany = Boolean(details.companyLogo || name);

  useEffect(() => {
    if (document.querySelector("link[data-tajmahal-colophon-font]")) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_URL;
    link.dataset.tajmahalColophonFont = "";
    document.head.append(link);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.add("is-visible");
      observer.disconnect();
    }, { root: element.closest(".tajmahal-template"), threshold: 0.6 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasCompany]);

  if (!hasCompany) return null;

  return (
    <footer ref={ref} className="tajmahal-colophon">
      <span className="tajmahal-colophon__rule" aria-hidden="true" />
      <p className="tajmahal-colophon__credit">
        <span>Designed by</span>
        {logo
          ? <img className="tajmahal-colophon__logo" src={logo} alt={name || "Invitation studio"} onError={() => setFailedLogo(logo)} />
          : <strong className="tajmahal-colophon__name">{name}</strong>}
      </p>
    </footer>
  );
}
