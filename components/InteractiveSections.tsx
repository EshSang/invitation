"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, Search, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";

type GalleryImage = { src: string; alt: string; caption: string };
type LookupResponse =
  | { status: "found"; guestName: string; tableName: string; seatNumber?: string }
  | { status: "suggestion"; suggestedName: string }
  | { status: "ambiguous" | "notFound" | "error"; message: string };

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

export function Countdown({ targetDate }: { targetDate: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer); }, []);
  const remaining = now === null ? 0 : Math.max(0, new Date(targetDate).getTime() - now);
  const units = [
    { label: "Days", value: Math.floor(remaining / 86_400_000) },
    { label: "Hours", value: Math.floor((remaining / 3_600_000) % 24) },
    { label: "Minutes", value: Math.floor((remaining / 60_000) % 60) },
    { label: "Seconds", value: Math.floor((remaining / 1000) % 60) },
  ];
  return <div className="countdown" aria-label="Time remaining until the wedding">{units.map((unit) => <div className="countdown-unit" key={unit.label}><AnimatePresence mode="popLayout" initial={false}><motion.span className="countdown-number" key={unit.value} initial={{ opacity: .35, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .22 }}>{String(unit.value).padStart(2, "0")}</motion.span></AnimatePresence><span className="countdown-label">{unit.label}</span></div>)}</div>;
}

export function GuestSearch() {
  const [name, setName] = useState("");
  const [invitationCode, setInvitationCode] = useState("");
  const [result, setResult] = useState<LookupResponse | null>(null);
  const [loading, setLoading] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || loading) return;
    setLoading(true); setResult(null);
    try {
      const response = await fetch("/api/guest-search", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, invitationCode }) });
      const data = (await response.json()) as LookupResponse;
      setResult(response.ok ? data : { status: "error", message: "We couldn't complete the search. Please try again." });
    } catch { setResult({ status: "error", message: "We're having trouble connecting. Please try again in a moment." }); }
    finally { setLoading(false); }
  }
  function useSuggestion() { if (result?.status === "suggestion") { setName(result.suggestedName); setResult(null); } }

  return <div className="guest-lookup"><form className="guest-form" onSubmit={handleSubmit}>
    <label className="field-label" htmlFor="guest-name">Your name</label>
    <div className="guest-input-wrap"><Search size={18} strokeWidth={1.5} aria-hidden="true" /><input id="guest-name" name="name" type="search" autoComplete="name" placeholder="Enter your name..." value={name} onChange={(event) => { setName(event.target.value); setResult(null); }} required maxLength={100} /><button type="submit" className="button button-sage" disabled={loading || !name.trim()}>{loading ? <><LoaderCircle size={16} className="spin" /> Searching</> : <>Search <ArrowRight size={16} /></>}</button></div>
    <label className="field-label code-label" htmlFor="invitation-code">Invitation code <span>(if one was sent to you)</span></label>
    <input className="code-input" id="invitation-code" name="invitationCode" type="text" autoComplete="off" placeholder="Optional" value={invitationCode} onChange={(event) => { setInvitationCode(event.target.value); setResult(null); }} maxLength={40} />
  </form><AnimatePresence mode="wait">{result && <motion.div className={`lookup-result result-${result.status}`} key={result.status + ("guestName" in result ? result.guestName : "")} role="status" aria-live="polite" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3 }}>
    {result.status === "found" ? <><span className="result-icon"><Check size={18} /></span><p className="eyebrow">A seat saved for you</p><h3>{result.guestName}</h3><div className="seat-details"><p><span>Table</span><strong>{result.tableName}</strong></p>{result.seatNumber && <p><span>Seat</span><strong>{result.seatNumber}</strong></p>}</div><p className="result-note">We look forward to celebrating with you.</p></> : result.status === "suggestion" ? <><p className="eyebrow">A name suggestion</p><p className="suggestion-copy">Did you mean <strong>{result.suggestedName}</strong>?</p><button className="text-link suggestion-button" type="button" onClick={useSuggestion}>Use this name <ArrowRight size={15} /></button></> : <><span className="result-icon result-icon-muted"><X size={17} /></span><p className="result-message">{result.message}</p>{result.status === "ambiguous" && <p className="result-note">Enter the invitation code from your card, or contact the organizers for help.</p>}</>}
  </motion.div>}</AnimatePresence></div>;
}

export function WeddingGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const activeImage = activeIndex === null ? null : images[activeIndex];
  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? 0 : (index + 1) % images.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? 0 : (index - 1 + images.length) % images.length);
    }
    document.addEventListener("keydown", onKeyDown); document.body.classList.add("lightbox-open");
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.classList.remove("lightbox-open"); };
  }, [activeIndex, images.length]);
  function move(direction: -1 | 1) { setActiveIndex((index) => index === null ? 0 : (index + direction + images.length) % images.length); }
  return <><div className="gallery-grid">{images.map((image, index) => <motion.button className={`gallery-tile gallery-tile-${index + 1}`} key={image.src} type="button" onClick={() => setActiveIndex(index)} aria-label={`Open photo: ${image.caption}`} whileHover={reduceMotion ? undefined : { y: -4 }} transition={{ duration: .25 }}><Image src={image.src} alt={image.alt} width={1200} height={900} sizes="(max-width: 640px) 50vw, 33vw" loading="lazy" /><span className="gallery-caption">{image.caption}</span></motion.button>)}</div>
    <AnimatePresence>{activeImage && activeIndex !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
      <button className="lightbox-close icon-button" type="button" onClick={() => setActiveIndex(null)} aria-label="Close gallery"><X /></button><button className="lightbox-arrow lightbox-prev icon-button" type="button" onClick={() => move(-1)} aria-label="Previous photo"><ArrowLeft /></button>
      <figure className="lightbox-figure"><AnimatePresence mode="wait"><motion.div className="lightbox-photo" key={activeImage.src} initial={{ opacity: 0, scale: .985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .985 }} transition={{ duration: .22 }}><Image src={activeImage.src} alt={activeImage.alt} width={1600} height={1100} sizes="90vw" /></motion.div></AnimatePresence><figcaption>{activeImage.caption}<span>{String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span></figcaption></figure>
      <button className="lightbox-arrow lightbox-next icon-button" type="button" onClick={() => move(1)} aria-label="Next photo"><ArrowRight /></button>
    </motion.div>}</AnimatePresence></>;
}
