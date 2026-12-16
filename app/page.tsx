import { ArrowDown, ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import Image from "next/image";
import { Countdown, GuestSearch, Reveal, WeddingGallery } from "@/components/InteractiveSections";
import { wedding } from "@/data/wedding";

const navLinks = [["Our story", "story"], ["The day", "details"], ["Find your seat", "find-your-seat"], ["Gallery", "gallery"]];

function SiteNavigation() {
  return <nav className="site-nav" aria-label="Main navigation">
    <a className="nav-monogram" href="#home" aria-label="Aushalya and [Groom Name], home">A <span>&</span> G</a>
    <div className="nav-links">{navLinks.map(([label, target]) => <a href={`#${target}`} key={target}>{label}</a>)}</div>
    <a className="nav-date" href="#details">{wedding.dateShort}</a>
    <details className="mobile-nav"><summary aria-label="Open navigation menu"><span /><span /></summary><div className="mobile-nav-panel">{navLinks.map(([label, target]) => <a href={`#${target}`} key={target}>{label}</a>)}</div></details>
  </nav>;
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p className="section-intro">{copy}</p>}<span className="heading-rule" aria-hidden="true"><span /></span></div>;
}

export default function Home() {
  return <main>
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-image" role="img" aria-label="A couple sharing a quiet moment together outdoors" style={{ backgroundImage: `url("${wedding.images.hero}")` }} />
      <div className="hero-wash" /><SiteNavigation />
      <div className="hero-content"><p className="hero-kicker">Together with their families</p><span className="hero-flourish" aria-hidden="true">❧</span><h1 id="hero-title">The Wedding Of</h1>
        <p className="hero-names"><span>{wedding.brideName}</span><i>&</i><span>{wedding.groomName}</span></p><p className="hero-date">{wedding.dateLong}</p>
        <a className="button button-light" href="#couple">View Invitation <ArrowDown size={15} strokeWidth={1.5} /></a>
      </div>
      <a className="scroll-cue" href="#couple" aria-label="Scroll to the invitation"><span>Scroll to discover</span><ArrowDown size={15} strokeWidth={1.4} /></a><div className="hero-side-note" aria-hidden="true">A day to remember · {wedding.year}</div>
    </section>

    <section className="couple-section section-pad" id="couple"><Reveal className="section-inner">
      <SectionHeading eyebrow="Two hearts, one story" title="We're getting married" /><p className="couple-lead">A little about the two of us, and the day our forever begins.</p>
      <div className="couple-pair">
        <article className="person"><div className="portrait portrait-bride"><Image src={wedding.images.bride} alt="A romantic portrait in soft natural light" width={900} height={1200} sizes="(max-width: 640px) 50vw, 310px" loading="lazy" /><span className="portrait-index">01</span></div><p className="person-role">The bride</p><h3>{wedding.brideName}</h3><p className="person-note">A kind heart, a thoughtful soul, and the most beautiful part of every day.</p></article>
        <span className="couple-ampersand" aria-hidden="true">&</span>
        <article className="person person-groom"><div className="portrait portrait-groom"><Image src={wedding.images.groom} alt="A warm portrait in the afternoon light" width={900} height={1200} sizes="(max-width: 640px) 50vw, 310px" loading="lazy" /><span className="portrait-index">02</span></div><p className="person-role">The groom</p><h3>{wedding.groomName}</h3><p className="person-note">Her calm in every storm, and the one who always knows how to make her smile.</p></article>
      </div>
    </Reveal></section>

    <section className="countdown-section" aria-labelledby="countdown-title"><div className="countdown-image" role="img" aria-label="A sunlit garden filled with soft greenery" /><div className="countdown-overlay" /><Reveal className="countdown-content"><p className="eyebrow eyebrow-light">Counting down to forever</p><h2 id="countdown-title">Every second brings us closer</h2><Countdown targetDate={wedding.date} /><p className="countdown-date">{wedding.dateLong} <span>·</span> {wedding.ceremonyTime}</p></Reveal></section>

    <section className="story-section section-pad" id="story"><div className="section-inner"><Reveal><SectionHeading eyebrow="Written in the stars" title="Our story" copy="Every great love story is made of little moments. These are a few of ours." /></Reveal>
      <div className="story-timeline">{wedding.story.map((moment, index) => <Reveal className={`story-row ${index % 2 === 1 ? "story-row-reverse" : ""}`} key={moment.title}><div className="story-photo"><Image src={moment.image} alt={moment.imageAlt} width={1100} height={850} sizes="(max-width: 640px) 100vw, 420px" loading="lazy" /><span>{String(index + 1).padStart(2, "0")}</span></div><div className="story-copy"><p className="eyebrow">{moment.date}</p><h3>{moment.title}</h3><p>{moment.description}</p></div></Reveal>)}</div>
    </div></section>

    <section className="details-section section-pad" id="details"><div className="section-inner"><Reveal><SectionHeading eyebrow="The beginning of always" title="Ceremony & reception" copy="We would be delighted to have you with us as we begin this next chapter." /></Reveal>
      <div className="details-layout"><Reveal className="details-photo-wrap"><Image src={wedding.images.venue} alt="A garden venue set for an intimate celebration" width={1400} height={1000} sizes="(max-width: 640px) 100vw, 520px" loading="lazy" /><span className="photo-caption">A day surrounded by those we love</span></Reveal>
        <Reveal className="event-details"><p className="eyebrow">Please join us</p><h3>{wedding.venueName}</h3><p className="venue-address">{wedding.venueAddress}</p><div className="event-facts"><div><CalendarDays size={18} /><span><small>Date</small>{wedding.dateLong}</span></div><div><Clock3 size={18} /><span><small>Ceremony</small>{wedding.ceremonyTime}</span></div><div><MapPin size={18} /><span><small>Reception</small>{wedding.receptionTime}</span></div></div><a className="text-link" href={wedding.mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a></Reveal>
      </div>
      <Reveal className="day-plan"><div className="day-plan-heading"><p className="eyebrow">A lovely day, together</p><h3>Wedding day timeline</h3></div><div className="day-plan-items">{wedding.timeline.map((item) => <div className="day-plan-item" key={item.label}><span className="timeline-dot" aria-hidden="true" /><p className="timeline-time">{item.time}</p><h4>{item.label}</h4><p className="timeline-description">{item.description}</p></div>)}</div></Reveal>
    </div></section>

    <section className="note-section section-pad"><Reveal className="note-inner"><p className="eyebrow">A note from us</p><span className="note-mark" aria-hidden="true">“</span><blockquote>{wedding.message}</blockquote><p className="note-signoff">With love,<br /><span>{wedding.brideName} & {wedding.groomName}</span></p><span className="heading-rule" aria-hidden="true"><span /></span></Reveal></section>

    <section className="guest-section section-pad" id="find-your-seat"><div className="section-inner guest-inner"><Reveal><SectionHeading eyebrow="A place just for you" title="Find your seat" copy="We've saved a special place for you. Find your table and join us in celebrating our special day." /></Reveal><GuestSearch /><p className="guest-help">Having trouble finding your invitation? <a href={`mailto:${wedding.contactEmail}`}>Get in touch with us</a>.</p></div></section>

    <section className="gallery-section section-pad" id="gallery"><div className="section-inner"><Reveal><SectionHeading eyebrow="A few favourite moments" title="The gallery" copy="Little glimpses of a love that feels like home." /></Reveal><WeddingGallery images={wedding.gallery} /></div></section>

    <section className="final-section"><div className="final-image" role="img" aria-label="An intimate wedding celebration in a garden" /><div className="final-overlay" /><Reveal className="final-content"><p className="eyebrow eyebrow-light">Until then, with love</p><h2>We can&apos;t wait to<br />celebrate with you</h2><p>Thank you for being part of our journey. Your presence will make our wedding day even more special.</p><p className="final-names">{wedding.brideName} <span>&</span> {wedding.groomName}</p><p className="final-date">{wedding.dateLong}</p></Reveal></section>

    <footer className="site-footer"><a className="footer-monogram" href="#home" aria-label="Back to top">A <span>&</span> G</a><p className="footer-date">{wedding.dateShort}</p><nav className="footer-links" aria-label="Footer navigation"><a href="#story">Our story</a><a href="#details">The day</a><a href="#find-your-seat">Find your seat</a><a href="#gallery">Gallery</a></nav><a className="footer-contact" href={`mailto:${wedding.contactEmail}`}>{wedding.contactEmail}</a><p className="copyright">Made with love · © {wedding.year} {wedding.brideName} & {wedding.groomName}</p></footer>
  </main>;
}
