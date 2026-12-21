import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { useInvitationDetails } from "../invitations/context";
import { formatDate, formatTime, mapURL, weddingISO } from "../invitations/model";
import { downloadCalendar } from "../invitations/calendar";
import { invitationExample } from "../invitations/templateData";
import type { RsvpTarget } from "../invitations/rsvp";
import { saveOrderRsvp } from "../invitations/rsvp";
import StudioColophon from "../invitations/components/StudioColophon";
import "./Tajmahal.css";

/** Starter scaffold for the Tajmahal wedding invitation template. */
export default function Tajmahal({ rsvpTarget }: { rsvpTarget?: RsvpTarget }) {
  const details = useInvitationDetails() || invitationExample(17)!;
  const edited = (id: string, original: string) => details.textOverrides?.elements[id]?.content ?? original;
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const countdownPageRef = useRef<HTMLElement>(null);
  const coupleLayerRef = useRef<HTMLImageElement>(null);
  const celebrationsPageRef = useRef<HTMLElement>(null);
  const fifthPageRef = useRef<HTMLElement>(null);
  const fifthCoupleRef = useRef<HTMLImageElement>(null);
  const sixthPageRef = useRef<HTMLElement>(null);
  const sixthCoupleRef = useRef<HTMLImageElement>(null);
  const seventhPageRef = useRef<HTMLElement>(null);
  const seventhCoupleRef = useRef<HTMLImageElement>(null);
  const seventhVideoRef = useRef<HTMLVideoElement>(null);
  const hasStarted = useRef(false);
  const videoFinished = useRef(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [posterVisible, setPosterVisible] = useState(true);
  const [promptVisible, setPromptVisible] = useState(true);
  const [showEnding, setShowEnding] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpCount, setRsvpCount] = useState(1);
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [rsvpStatus, setRsvpStatus] = useState("");
  const [rsvpBusy, setRsvpBusy] = useState(false);
  const firstFamilyRef = useRef<HTMLParagraphElement>(null);
  const secondFamilyRef = useRef<HTMLParagraphElement>(null);
  const [familyLineCounts, setFamilyLineCounts] = useState<[number, number]>([1, 1]);

  useLayoutEffect(() => {
    const elements = [firstFamilyRef.current, secondFamilyRef.current];
    const count = (element: HTMLElement | null) => {
      if (!element) return 1;
      const lineHeight = parseFloat(getComputedStyle(element).lineHeight);
      return lineHeight ? Math.max(1, Math.round(element.getBoundingClientRect().height / lineHeight)) : 1;
    };
    const update = () => setFamilyLineCounts(previous => {
      const next: [number, number] = [count(elements[0]), count(elements[1])];
      return next[0] === previous[0] && next[1] === previous[1] ? previous : next;
    });
    update();
    const observer = new ResizeObserver(update);
    elements.forEach(element => element && observer.observe(element));
    return () => observer.disconnect();
  }, [details.groomFamily, details.brideFamily, details.brideFirst]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const scroller = document.querySelector(".tajmahal-template");
    const page = scroller?.querySelector<HTMLElement>('[data-invite-section="t17.families"]');
    if (!scroller || !page) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      page.classList.add("is-visible");
      observer.disconnect();
    }, { root: scroller, threshold: 0.2 });

    observer.observe(page);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const page = countdownPageRef.current;
    const layer = coupleLayerRef.current;
    const scroller = page?.closest(".tajmahal-template");
    if (!page || !layer || !scroller) return;

    let frame = 0;
    const updateParallax = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = page.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1,
          (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height),
        ));
        layer.style.setProperty("--couple-scroll-y", `${(progress * 16) - 8}%`);
      });
    };

    scroller.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  useEffect(() => {
    const page = fifthPageRef.current;
    const couple = fifthCoupleRef.current;
    const scroller = page?.closest<HTMLElement>(".tajmahal-template");
    if (!page || !couple || !scroller) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const updateParallax = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = page.getBoundingClientRect();
        const top = bounds.top - scroller.getBoundingClientRect().top;
        const progress = Math.max(0, Math.min(1,
          (scroller.clientHeight - top) / (scroller.clientHeight + bounds.height),
        ));
        couple.style.setProperty("--nikah-scroll-y", `${(progress - 0.5) * 16}%`);
      });
    };

    scroller.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  useEffect(() => {
    const page = sixthPageRef.current;
    const couple = sixthCoupleRef.current;
    const scroller = page?.closest<HTMLElement>(".tajmahal-template");
    if (!page || !couple || !scroller) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const updateParallax = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = page.getBoundingClientRect();
        const top = bounds.top - scroller.getBoundingClientRect().top;
        const progress = Math.max(0, Math.min(1,
          (scroller.clientHeight - top) / (scroller.clientHeight + bounds.height),
        ));
        couple.style.setProperty("--garden-scroll-y", `${(progress - 0.5) * 16}%`);
      });
    };

    scroller.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  useEffect(() => {
    const page = seventhPageRef.current;
    const couple = seventhCoupleRef.current;
    const scroller = page?.closest<HTMLElement>(".tajmahal-template");
    if (!page || !couple || !scroller) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const updateParallax = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = page.getBoundingClientRect();
        const top = bounds.top - scroller.getBoundingClientRect().top;
        const progress = Math.max(0, Math.min(1,
          (scroller.clientHeight - top) / (scroller.clientHeight + bounds.height),
        ));
        couple.style.setProperty("--terrace-scroll-y", `${(progress - 0.5) * 15}%`);
      });
    };

    scroller.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  useEffect(() => {
    const video = seventhVideoRef.current;
    const page = seventhPageRef.current;
    const scroller = page?.closest<HTMLElement>(".tajmahal-template");
    if (!video || !page || !scroller) return;

    // Set both the DOM properties and attributes before mobile playback attempts.
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    const playBackground = () => {
      if (document.hidden || !video.paused) return;
      video.muted = true;
      // A blocked attempt is retried on readiness, scene entry, or a user gesture.
      void video.play().catch(() => {});
    };
    let sceneVisible = false;
    const observer = new IntersectionObserver(([entry]) => {
      sceneVisible = entry.isIntersecting;
      if (sceneVisible) playBackground();
    }, { root: scroller, threshold: 0.1 });
    const resumeVisibleBackground = () => {
      if (sceneVisible) playBackground();
    };

    observer.observe(page);
    video.addEventListener("canplay", playBackground);
    // The opening tap also gives this video a playback attempt in a user gesture.
    scroller.addEventListener("click", playBackground, { passive: true });
    scroller.addEventListener("touchend", playBackground, { passive: true });
    document.addEventListener("visibilitychange", resumeVisibleBackground);
    playBackground();
    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", playBackground);
      scroller.removeEventListener("click", playBackground);
      scroller.removeEventListener("touchend", playBackground);
      document.removeEventListener("visibilitychange", resumeVisibleBackground);
    };
  }, []);

  useEffect(() => {
    const page = celebrationsPageRef.current;
    const scroller = page?.closest<HTMLElement>(".tajmahal-template");
    if (!page || !scroller) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { root: scroller, threshold: 0.15 });

    page.querySelectorAll(".tajmahal-template__celebration-card:not(.is-visible)").forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, [details.events]);

  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>(".tajmahal-template");
    if (!scroller) return;

    let animating = false;
    let accDelta = 0;
    let resetTimer = 0;
    const THRESHOLD = 50;
    const DURATION = 1400;

    const pageOffset = (el: HTMLElement) =>
      el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;

    const animateTo = (to: number) => {
      const from = scroller.scrollTop;
      const dist = to - from;
      if (Math.abs(dist) < 2) return;
      animating = true;
      scroller.style.scrollSnapType = "none";
      scroller.style.scrollBehavior = "auto";
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / DURATION, 1);
        const ease = p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
        scroller.scrollTop = from + dist * ease;
        if (p < 1) {
          requestAnimationFrame(tick);
        } else {
          scroller.scrollTop = to;
          scroller.style.scrollSnapType = "";
          scroller.style.scrollBehavior = "";
          animating = false;
        }
      };
      requestAnimationFrame(tick);
    };

    const isLocked = () => !videoFinished.current && scroller.scrollTop < 10;

    // Only the celebration cards page one at a time; everything else scrolls natively.
    const slideTarget = (dir: 1 | -1): number | null => {
      const offsets = Array.from(scroller.querySelectorAll<HTMLElement>(".tajmahal-template__celebration-slide")).map(pageOffset);
      if (!offsets.length) return null;
      const top = scroller.scrollTop;
      if (top < offsets[0] - 10 || top > offsets[offsets.length - 1] + 10) return null;
      if (dir === 1) return offsets.find(offset => offset > top + 10) ?? null;
      for (let i = offsets.length - 1; i >= 0; i--) if (offsets[i] < top - 10) return offsets[i];
      return null;
    };

    const onWheel = (e: WheelEvent) => {
      if (isLocked() || animating) { e.preventDefault(); return; }
      const target = slideTarget(e.deltaY > 0 ? 1 : -1);
      if (target === null) { accDelta = 0; return; }
      e.preventDefault();
      accDelta += e.deltaY;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => { accDelta = 0; }, 200);
      if (Math.abs(accDelta) < THRESHOLD) return;
      accDelta = 0;
      animateTo(target);
    };

    let touchStartY: number | null = null;
    let touchMode: "slide" | "native" | null = null;
    const isFormControl = (target: EventTarget | null) =>
      target instanceof Element && !!target.closest("input,textarea,select");

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches.length === 1 && !isFormControl(e.target) ? e.touches[0].clientY : null;
      touchMode = null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (isLocked()) { e.preventDefault(); return; }
      if (touchStartY === null || e.touches.length !== 1) return;
      if (animating) { e.preventDefault(); return; }
      if (touchMode === null) {
        const deltaY = touchStartY - e.touches[0].clientY;
        if (Math.abs(deltaY) < 6) return;
        touchMode = slideTarget(deltaY > 0 ? 1 : -1) === null ? "native" : "slide";
      }
      if (touchMode === "slide") e.preventDefault();
    };

    const onTouchEnd = (e: TouchEvent) => {
      const startY = touchStartY;
      const mode = touchMode;
      touchStartY = null;
      touchMode = null;
      if (startY === null || mode !== "slide" || animating) return;
      const deltaY = startY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < THRESHOLD) return;
      const target = slideTarget(deltaY > 0 ? 1 : -1);
      if (target !== null) animateTo(target);
    };

    scroller.addEventListener("wheel", onWheel, { passive: false });
    scroller.addEventListener("touchstart", onTouchStart, { passive: true });
    scroller.addEventListener("touchmove", onTouchMove, { passive: false });
    scroller.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      scroller.removeEventListener("wheel", onWheel);
      scroller.removeEventListener("touchstart", onTouchStart);
      scroller.removeEventListener("touchmove", onTouchMove);
      scroller.removeEventListener("touchend", onTouchEnd);
      window.clearTimeout(resetTimer);
    };
  }, []);

  function playOpening(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setPromptVisible(false);
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
      void audioRef.current.play().catch(() => {});
    }
    if (!videoRef.current) return;
    videoRef.current.muted = true;
    if (!hasStarted.current) {
      videoRef.current.currentTime = 1.5;
      hasStarted.current = true;
    }
    void videoRef.current.play().catch(() => {});
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.35;
      void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }

  const weddingTime = new Date(weddingISO(details)).getTime();
  const remaining = Math.max(0, (Number.isFinite(weddingTime) ? weddingTime : now) - now);
  const countdown = [
    Math.floor(remaining / 86400000),
    Math.floor(remaining / 3600000) % 24,
    Math.floor(remaining / 60000) % 60,
    Math.floor(remaining / 1000) % 60,
  ];

  useEffect(() => {
    const scroller = document.querySelector(".tajmahal-template");
    if (!scroller) return;
    const targets = scroller.querySelectorAll(".tajmahal-template__nikah-details,.tajmahal-template__rsvp-card,.tajmahal-template__wishes-content");
    if (!targets.length) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { root: scroller, threshold: 0.15 });
    targets.forEach(t => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const nikah = details.events.find(e => /nikah|nikkah|wedding/i.test(e.title)) ?? details.events[1];
  const firstPerson = details.brideFirst
    ? { key: "bride", label: "Bride", name: details.bride, family: details.brideFamily }
    : { key: "groom", label: "Groom", name: details.groom, family: details.groomFamily };
  const secondPerson = details.brideFirst
    ? { key: "groom", label: "Groom", name: details.groom, family: details.groomFamily }
    : { key: "bride", label: "Bride", name: details.bride, family: details.brideFamily };
  const coupleNames = `${firstPerson.name} & ${secondPerson.name}`;
  const sortedEvents = details.events
    .map((event, index) => ({ event, index }))
    .sort((a, b) => {
      if (!a.event.date || !b.event.date) return a.event.date ? -1 : b.event.date ? 1 : a.index - b.index;
      return a.event.date.localeCompare(b.event.date) || (a.event.time || "").localeCompare(b.event.time || "") || a.index - b.index;
    });
  let revealStep = 0;
  const reveal = () => ({ "--seq": revealStep++ }) as React.CSSProperties;
  const familyLines = (text: string, lines: number) => Array.from({ length: lines }, (_, line) => (
    <span key={line} className="tajmahal-template__family-line tajmahal-template__reveal" data-copy={text} style={{ "--line": line, "--seq": revealStep++ } as React.CSSProperties} aria-hidden="true" />
  ));

  async function submitRsvp(e: React.FormEvent) {
    e.preventDefault();
    if (!rsvpTarget || rsvpBusy) return;
    setRsvpBusy(true);
    setRsvpStatus("Sending…");
    try {
      await saveOrderRsvp(rsvpTarget, {
        name: rsvpName.trim(),
        attendance: "yes",
        count: rsvpCount,
        guests: [],
        message: rsvpMessage.trim(),
      });
      setRsvpStatus("Thank you! Your RSVP has been received.");
    } catch (err) {
      setRsvpStatus(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setRsvpBusy(false);
    }
  }

  return (
    <main className="tajmahal-template" data-colophon-scroller>
      <section className="tajmahal-template__entry" data-invite-section="t17.entry" aria-label="Tajmahal wedding invitation opening video">
        <audio ref={audioRef} src={details.music || '/templates/tajmahal/assets/music.mp3'} loop preload="none" onPlay={() => setMusicPlaying(true)} onPause={() => setMusicPlaying(false)} />
        <button className="tajmahal-template__entry-trigger" type="button" onClick={playOpening} aria-label="Tap here to begin the celebration">
          <video
            ref={videoRef}
            className="tajmahal-template__entry-video"
            src="/templates/tajmahal/assets/opening.mp4"
            poster="/templates/tajmahal/assets/opening-poster.jpg"
            preload="auto"
            playsInline
            muted
            onPlaying={() => setPosterVisible(false)}
            onTimeUpdate={() => {
              const video = videoRef.current;
              if (video && video.duration > 0 && video.duration - video.currentTime <= 3) { setShowEnding(true); videoFinished.current = true; }
            }}
            onEnded={() => { setShowEnding(true); videoFinished.current = true; }}
            aria-label="Opening video"
          />
          {posterVisible && <img className="tajmahal-template__entry-poster" src="/templates/tajmahal/assets/opening-poster.jpg" alt="" />}
          <span className={`tajmahal-template__tap-prompt${promptVisible ? "" : " is-hidden"}`} data-invite-text="t17.entry.prompt" data-invite-label="Tap prompt" aria-hidden={!promptVisible}>{edited("t17.entry.prompt", "Tap here to begin the celebration")}</span>
        </button>
        <button className="tajmahal-template__music" type="button" aria-label={musicPlaying ? "Pause music" : "Play music"} onClick={toggleMusic}>
          {musicPlaying ? "Ⅱ" : "♫"}
        </button>
        {showEnding && <div className="tajmahal-template__ending-copy" aria-live="polite">
          <p className="tajmahal-template__ending-name" data-invite-text={`t17.ending.${firstPerson.key}`} data-invite-label={`${firstPerson.label} name`}>{edited(`t17.ending.${firstPerson.key}`, firstPerson.name)}</p>
          <span className="tajmahal-template__ending-weds" data-invite-text="t17.ending.weds" data-invite-label="Weds text">{edited("t17.ending.weds", "Weds")}</span>
          <p className="tajmahal-template__ending-name" data-invite-text={`t17.ending.${secondPerson.key}`} data-invite-label={`${secondPerson.label} name`}>{edited(`t17.ending.${secondPerson.key}`, secondPerson.name)}</p>
          {details.date && <p className="tajmahal-template__ending-detail" data-invite-text="t17.ending.date" data-invite-label="Wedding date">{edited("t17.ending.date", formatDate(details.date))}</p>}
        </div>}
      </section>
      <section className="tajmahal-template__families-page" data-invite-section="t17.families" aria-labelledby="tajmahal-families-title">
        <p className="tajmahal-template__eyebrow" data-invite-text="t17.families.heading" data-invite-label="Family heading">{edited("t17.families.heading", "Together with our families")}</p>
        <span className="tajmahal-template__ornament tajmahal-template__ornament--spacer" aria-hidden="true">──── ❀ ────</span>
        <h1 id="tajmahal-families-title" className="tajmahal-template__families-heading" data-invite-text={`t17.families.${firstPerson.key}`} data-invite-label={`${firstPerson.label} name`}>{edited(`t17.families.${firstPerson.key}`, firstPerson.name)}</h1>
        <div className="tajmahal-template__family-grid">
          <div className="tajmahal-template__family">
            {firstPerson.family.trim() && <p ref={firstFamilyRef} className="tajmahal-template__family-details" data-invite-text={`t17.families.${firstPerson.key}-family`} data-invite-label={`${firstPerson.label} family`}>{edited(`t17.families.${firstPerson.key}-family`, firstPerson.family)}{familyLines(edited(`t17.families.${firstPerson.key}-family`, firstPerson.family), familyLineCounts[0])}</p>}
          </div>
          <div className="tajmahal-template__family">
            <span className="tajmahal-template__ornament tajmahal-template__ornament--small tajmahal-template__reveal" style={reveal()} aria-hidden="true">──── ❀ ────</span>
            <h2 className="tajmahal-template__reveal" style={reveal()} data-invite-text={`t17.families.${secondPerson.key}`} data-invite-label={`${secondPerson.label} name`}>{edited(`t17.families.${secondPerson.key}`, secondPerson.name)}</h2>
            {secondPerson.family.trim() && <p ref={secondFamilyRef} className="tajmahal-template__family-details" data-invite-text={`t17.families.${secondPerson.key}-family`} data-invite-label={`${secondPerson.label} family`}>{edited(`t17.families.${secondPerson.key}-family`, secondPerson.family)}{familyLines(edited(`t17.families.${secondPerson.key}-family`, secondPerson.family), familyLineCounts[1])}</p>}
          </div>
        </div>
        <p className="tajmahal-template__family-message tajmahal-template__reveal" style={reveal()} data-invite-text="t17.families.message" data-invite-label="Invitation message">{edited("t17.families.message", details.message)}</p>
        <span className="tajmahal-template__ornament tajmahal-template__ornament--spacer" aria-hidden="true">──── ❀ ────</span>
      </section>
      <section ref={countdownPageRef} className="tajmahal-template__countdown-page" data-invite-section="t17.countdown" aria-label="Wedding countdown">
        <div className="tajmahal-template__countdown-canvas">
          <img
            ref={coupleLayerRef}
            className="tajmahal-template__countdown-couple"
            src="/templates/tajmahal/assets/3-couple.webp"
            alt=""
            aria-hidden="true"
          />
          <div className="tajmahal-template__countdown-grid" aria-live="off">
            {countdown.map((value, index) => (
              <div className="tajmahal-template__countdown-item" key={index}>
                <strong>{String(value).padStart(2, "0")}</strong>
                <span>{["Days", "Hours", "Minutes", "Seconds"][index]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section ref={celebrationsPageRef} className="tajmahal-template__fourth-page" data-invite-section="t17.scene4" aria-label="Wedding celebrations">
        <div className="tajmahal-template__fourth-backdrop" aria-hidden="true">
          <img className="tajmahal-template__fourth-image" src="/templates/tajmahal/assets/4.webp" alt="" loading="lazy" />
        </div>
        <div className="tajmahal-template__celebration-stack">
          {sortedEvents.map(({ event, index }) => {
            const sectionId = `t17.event-${event.id || `legacy-${index}`}`;
            const field = (name: string, label: string) => ({
              "data-invite-text": `${sectionId}.${name}`,
              "data-invite-label": `${event.title} · ${label}`,
            });
            const text = (name: string, value: string) => edited(`${sectionId}.${name}`, value);
            return <div className="tajmahal-template__celebration-slide" key={event.id ?? index} data-invite-section={sectionId} role="group" aria-label={event.title}>
              <div className="tajmahal-template__celebration-card">
                <h2 {...field("title", "Celebration title")}>{text("title", event.title)}</h2>
                {event.date && <>
                  <time className="tajmahal-template__event-date" dateTime={event.date}>
                    <span className="tajmahal-template__event-day" {...field("day", "Day")}>{text("day", formatDate(event.date, { day: "numeric" }))}</span>
                    <span className="tajmahal-template__event-month-year">
                      <span {...field("month", "Month")}>{text("month", formatDate(event.date, { month: "long" }))}</span>
                      <span className="tajmahal-template__event-year" {...field("year", "Year")}>{text("year", formatDate(event.date, { year: "numeric" }))}</span>
                    </span>
                  </time>
                  <p className="tajmahal-template__event-weekday" {...field("weekday", "Weekday")}>{text("weekday", formatDate(event.date, { weekday: "long" }))}</p>
                </>}
                {event.time && <p className="tajmahal-template__event-time" {...field("time", "Time")}>{text("time", formatTime(event.time))}</p>}
                <div className="tajmahal-template__event-location">
                  <h3 {...field("venue", "Venue")}>{text("venue", event.venue)}</h3>
                  {event.address && <p {...field("address", "Address")}>{text("address", event.address)}</p>}
                </div>
                <div className="tajmahal-template__event-actions">
                  {(event.map || event.venue || event.address) && <a href={mapURL(event.venue, event.address, event.map)} target="_blank" rel="noreferrer" aria-label={`Directions to ${event.title}`}>
                    <span {...field("directions", "Directions label")}>{text("directions", "Directions")}</span>
                  </a>}
                  {event.date && <button type="button" onClick={() => downloadCalendar(event, details.offset, coupleNames)} aria-label={`Save the date for ${event.title}`}>
                    <span {...field("calendar", "Save the date label")}>{text("calendar", "Save the date")}</span> <span aria-hidden="true">+</span>
                  </button>}
                </div>
              </div>
            </div>;
          })}
        </div>
      </section>
      <section ref={fifthPageRef} className="tajmahal-template__fifth-page" data-invite-section="t17.scene5" aria-label="Nikah ceremony">
        <div className="tajmahal-template__fifth-canvas">
          <img className="tajmahal-template__fifth-image" src="/templates/tajmahal/assets/5.webp" alt="" aria-hidden="true" loading="lazy" />
          {nikah && <div className="tajmahal-template__nikah-details">
            <h2 data-invite-text="t17.scene5.title" data-invite-label="Nikah title">{edited("t17.scene5.title", "Nikah")}</h2>
            {nikah.date && <time className="tajmahal-template__nikah-date" dateTime={nikah.date}>
              <span data-invite-text="t17.scene5.date" data-invite-label="Nikah date">{edited("t17.scene5.date", formatDate(nikah.date))}</span>
            </time>}
            {nikah.time && <p className="tajmahal-template__nikah-time" data-invite-text="t17.scene5.time" data-invite-label="Nikah time">{edited("t17.scene5.time", formatTime(nikah.time))}</p>}
            <h3 data-invite-text="t17.scene5.venue" data-invite-label="Nikah venue">{edited("t17.scene5.venue", nikah.venue)}</h3>
            {nikah.address && <p className="tajmahal-template__nikah-address" data-invite-text="t17.scene5.address" data-invite-label="Nikah address">{edited("t17.scene5.address", nikah.address)}</p>}
          </div>}
          <img ref={fifthCoupleRef} className="tajmahal-template__fifth-couple" src="/templates/tajmahal/assets/5-couple.webp" alt="" aria-hidden="true" draggable={false} />
        </div>
      </section>
      <section ref={sixthPageRef} className="tajmahal-template__sixth-page" data-invite-section="t17.scene6" aria-label="RSVP">
        <div className="tajmahal-template__sixth-canvas">
          <img className="tajmahal-template__sixth-image" src="/templates/tajmahal/assets/6.webp" alt="" aria-hidden="true" loading="lazy" />
          <div className="tajmahal-template__rsvp-card">
            <form className="tajmahal-template__rsvp-form" onSubmit={submitRsvp}>
              <h2 data-invite-text="t17.rsvp.heading" data-invite-label="RSVP heading">{edited("t17.rsvp.heading", "Will you be attending our wedding?")}</h2>
              <input className="tajmahal-template__rsvp-input" type="text" required autoComplete="name" placeholder="Your name" aria-label="Your name" value={rsvpName} onChange={e => setRsvpName(e.target.value)} maxLength={120} />
              <div className="tajmahal-template__rsvp-count-row">
                <span>Number of guests</span>
                <div className="tajmahal-template__rsvp-count-controls">
                  <button type="button" aria-label="Remove one guest" onClick={() => setRsvpCount(c => Math.max(1, c - 1))}>−</button>
                  <input type="number" min={1} max={10} value={rsvpCount} onChange={e => setRsvpCount(Math.max(1, Math.min(10, Number(e.target.value) || 1)))} aria-label="Number of guests" />
                  <button type="button" aria-label="Add one guest" onClick={() => setRsvpCount(c => Math.min(10, c + 1))}>+</button>
                </div>
              </div>
              <textarea className="tajmahal-template__rsvp-message" rows={1} placeholder="A personal message for us..." aria-label="A personal message for us" value={rsvpMessage} onChange={e => setRsvpMessage(e.target.value)} maxLength={1000} />
              <button className="tajmahal-template__rsvp-submit" type="submit" disabled={rsvpBusy}>{rsvpBusy ? "Sending…" : "Submit RSVP"}</button>
              {rsvpStatus && <p className="tajmahal-template__rsvp-status" role="status" aria-live="polite">{rsvpStatus}</p>}
            </form>
          </div>
          <img ref={sixthCoupleRef} className="tajmahal-template__sixth-couple" src="/templates/tajmahal/assets/6-couple.webp" alt="" aria-hidden="true" draggable={false} />
        </div>
      </section>
      <section ref={seventhPageRef} className="tajmahal-template__seventh-page" data-invite-section="t17.scene7" aria-label="Wishes for the couple">
        <div className="tajmahal-template__seventh-canvas">
          <video ref={seventhVideoRef} className="tajmahal-template__seventh-image" src="/templates/tajmahal/assets/7.mp4" poster="/templates/tajmahal/assets/7.webp" preload="metadata" loop muted playsInline controls={false} aria-hidden="true" />
          <div className="tajmahal-template__wishes-content">
            <p className="tajmahal-template__footer-names" data-invite-text="t17.footer.names" data-invite-label="Couple names">{edited("t17.footer.names", coupleNames)}</p>
            {details.date && <p className="tajmahal-template__footer-date" data-invite-text="t17.footer.date" data-invite-label="Wedding date">{edited("t17.footer.date", formatDate(details.date))}</p>}
          </div>
          <img ref={seventhCoupleRef} className="tajmahal-template__seventh-couple" src="/templates/tajmahal/assets/7-couple.webp" alt="" aria-hidden="true" draggable={false} />
        </div>
        <button className="tajmahal-template__music tajmahal-template__music--last" type="button" aria-label={musicPlaying ? "Pause music" : "Play music"} onClick={toggleMusic}>
          {musicPlaying ? "Ⅱ" : "♫"}
        </button>
      </section>
      <StudioColophon details={details} />
    </main>
  );
}
