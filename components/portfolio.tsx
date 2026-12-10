"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode, type TouchEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Award, Check, ChevronLeft, ChevronRight, Download, ExternalLink, Facebook, Film, Instagram, Mail, MapPin, Menu, MessageCircle, Music2, Phone, Play, Send, Sparkles, Trophy, X, Youtube } from "lucide-react";
import { gallery, galleryCategories, projectCategories, projects, site, type Project } from "@/content/site";

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={{ y: 18 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: reduce ? 0 : 0.72, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function SectionHeading({ eyebrow, title, intro, light = false }: { eyebrow: string; title: string; intro?: string; light?: boolean }) {
  return <Reveal className={`section-heading ${light ? "section-heading-light" : ""}`}><p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p><h2>{title}</h2>{intro && <p className="section-intro">{intro}</p>}</Reveal>;
}

function DownloadLink({ className = "", children = "Download Artist Portfolio" }: { className?: string; children?: ReactNode }) {
  return <a className={className} href={site.pdf} download="Prapti_Shrestha_Artist_Portfolio.pdf"><Download size={16} strokeWidth={1.7} />{children}</a>;
}

function SocialLinks() {
  const entries = Object.entries(site.socials).filter(([, url]) => url);
  if (!entries.length) return null;
  const icons = { instagram: Instagram, facebook: Facebook, tiktok: Music2, youtube: Youtube };
  return <div className="social-links" aria-label="Verified social media profiles">{entries.map(([label, url]) => { const Icon = icons[label as keyof typeof icons] || ExternalLink; return <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Prapti Shrestha on ${label}`}><Icon size={17} /><span>{label}</span></a>; })}</div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.classList.toggle("menu-open", open); return () => document.body.classList.remove("menu-open"); }, [open]);
  return <header className="site-header">
    <div className="header-inner page-container">
      <a href="#home" className="brand" onClick={() => setOpen(false)} aria-label="Prapti Shrestha, home">Prapti<span> Shrestha</span><i aria-hidden="true">.</i></a>
      <nav className="desktop-nav" aria-label="Primary navigation">{site.navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <a className="header-cta" href="#contact">Book / Collaborate <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X size={23} /> : <Menu size={23} />}</button>
    </div>
    <nav id="mobile-menu" className={`mobile-nav ${open ? "is-open" : ""}`} aria-label="Mobile navigation" aria-hidden={!open}>
      {site.navigation.map(item => <a key={item.href} href={item.href} onClick={() => { document.body.classList.remove("menu-open"); setOpen(false); }} tabIndex={open ? 0 : -1}>{item.label}<ArrowUpRight size={17} /></a>)}
      <a className="mobile-book" href="#contact" onClick={() => { document.body.classList.remove("menu-open"); setOpen(false); }} tabIndex={open ? 0 : -1}>Book / Collaborate <ArrowUpRight size={17} /></a>
    </nav>
  </header>;
}

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value.match(/^\d+\+$/) ? "0+" : value);
  useEffect(() => {
    const number = Number(value.replace("+", ""));
    if (!value.endsWith("+")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDisplay(value); return; }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1150, 1);
        setDisplay(`${Math.round(number * (1 - Math.pow(1 - progress, 3)))}+`);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);
  return <span ref={ref}>{display}</span>;
}

function Hero() {
  return <section id="home" className="hero">
    <div className="hero-copy">
      <div className="hero-copy-inner">
        <Reveal><p className="eyebrow"><span className="eyebrow-line" />ACTRESS Â· MODEL Â· DANCER Â· PERFORMER</p></Reveal>
        <Reveal delay={0.06}><p className="hero-hello">Hello, I&apos;m</p><h1>Prapti<br /><em>Shrestha</em></h1></Reveal>
        <Reveal delay={0.13}><p className="hero-roles">Actress <span>|</span> Model <span>|</span> Dancer <span>|</span> Performer</p><p className="hero-slogan">{site.slogan}</p><p className="hero-description">A passionate and versatile artist bringing creativity, expression and authenticity to every performance, from the stage to the screen.</p></Reveal>
        <Reveal delay={0.19} className="hero-actions"><a className="button button-dark" href="#film-projects">Explore My Work <ArrowUpRight size={16} /></a><DownloadLink className="button button-outline">Download Portfolio</DownloadLink><a className="text-link" href="#contact">Contact Me <ArrowRight size={16} /></a></Reveal>
        <Reveal delay={0.25} className="hero-lower"><span className="availability"><span className="availability-dot" /> Available for Auditions &amp; Collaborations</span><SocialLinks /></Reveal>
      </div>
      <a href="#highlights" className="scroll-cue" aria-label="Scroll to career highlights"><ArrowDown size={15} /> SCROLL TO DISCOVER</a>
    </div>
    <div className="hero-visual"><Image src={site.portrait} alt="Prapti Shrestha in a yellow dress, looking toward the camera" fill sizes="(max-width: 900px) 100vw, 45vw" priority className="hero-image" /><div className="hero-image-shade" /><span className="hero-side-label">PRAPTI SHRESTHA / OFFICIAL PORTFOLIO</span><div className="hero-image-caption"><span>01 / A NEW CHAPTER</span><span>KATHMANDU, NEPAL</span></div></div>
  </section>;
}

function Highlights() {
  return <section id="highlights" className="highlights"><div className="page-container highlights-inner"><p className="highlights-label">AT A GLANCE<br /><span>THE JOURNEY SO FAR</span></p><div className="stats-grid">{site.highlights.map((item, i) => <Reveal key={item.label} delay={i * 0.04} className="stat"><strong><Counter value={item.value} /></strong><span>{item.label}</span></Reveal>)}</div></div></section>;
}

function About() {
  return <section id="about" className="about-section section-pad"><div className="page-container about-layout"><Reveal className="about-art"><div className="about-photo"><Image src={site.portrait} alt="Portrait of Prapti Shrestha" fill sizes="(max-width: 900px) 90vw, 35vw" /></div><div className="about-art-note"><span className="script-mark">P<span>.</span></span><p>Movement.<br />Expression.<br />Storytelling.</p></div></Reveal><div className="about-content"><SectionHeading eyebrow="01 / ABOUT THE ARTIST" title="Meet Prapti Shrestha" /><Reveal><p className="lead-copy">A passionate and versatile Nepali artist with a strong foundation in dance, modeling and on-camera performance.</p><p>Prapti&apos;s creative journey includes official music videos, dance covers, advertisements, promotional campaigns and film acting. Having trained with The Cartoonz Crew Dance Studio since 2019, she continues to explore new creative opportunities through acting, movement, storytelling and artistic expression.</p><p>Her ambition is to establish a meaningful career in the entertainment industry while bringing dedication, authenticity and confidence to every project.</p></Reveal><Reveal className="fact-grid">{site.facts.map(fact => <div className="fact" key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></div>)}</Reveal><Reveal><DownloadLink className="underlined-link">Download Artist Portfolio <ArrowUpRight size={17} /></DownloadLink></Reveal></div></div></section>;
}

function ProjectDialog({ project, onClose, onWatch }: { project: Project; onClose: () => void; onWatch: (url: string) => void }) {
  return <Dialog onClose={onClose} label={`${project.title} details`}><div className="project-dialog-content"><p className="eyebrow"><span className="eyebrow-line" />{project.category.toUpperCase()}</p><h2>{project.title}</h2><p className="dialog-description">{project.description}</p><dl className="dialog-facts"><div><dt>Artist</dt><dd>{site.name}</dd></div><div><dt>Role</dt><dd>{project.role}</dd></div>{project.year && <div><dt>Release year</dt><dd>{project.year}</dd></div>}{project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}</dl><div className="dialog-actions">{project.videoUrl && <button className="button button-dark" type="button" onClick={() => onWatch(project.videoUrl!)}><Play size={15} /> Watch Video</button>}<a className="button button-outline" href="#contact" onClick={onClose}>Enquire About a Project <ArrowUpRight size={15} /></a></div></div></Dialog>;
}

function Dialog({ children, onClose, label, className = "" }: { children: ReactNode; onClose: () => void; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const dialog = ref.current;
    const closeButton = dialog?.querySelector<HTMLButtonElement>(".dialog-close");
    closeButton?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !dialog) return;
      const focusable = [...dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === focusable.at(-1)) { event.preventDefault(); focusable[0].focus(); }
    }
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); previous?.focus(); };
  }, [onClose]);
  return <div className="dialog-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><div ref={ref} className={`dialog-panel ${className}`} role="dialog" aria-modal="true" aria-label={label}><button className="dialog-close" type="button" aria-label="Close dialog" onClick={onClose}><X size={20} /></button>{children}</div></div>;
}

function FilmFeature({ onDetails, onWatch }: { onDetails: (project: Project) => void; onWatch: (url: string) => void }) {
  const film = projects.find(p => p.id === "kangal-karodpati")!;
  return <section id="film-projects" className="film-section section-pad"><div className="page-container"><SectionHeading eyebrow="02 / FEATURE FILM" title="The next chapter unfolds." light intro="A screen debut and a new space for storytelling." /><Reveal className="film-feature"><div className="film-image"><Image src={site.portrait} alt="Artist portrait of Prapti Shrestha; film promotional imagery is forthcoming" fill sizes="(max-width: 900px) 100vw, 44vw" /><span className="film-image-tag">ARTIST PORTRAIT</span></div><div className="film-copy"><div className="film-index"><span>FEATURED FILM</span><span>01 â€” 01</span></div><div><p className="film-kicker">FILM DEBUT / SHOOTING COMPLETED</p><h3>Kangal<br /><em>Karodpati</em></h3><p className="film-description">{film.description}</p><div className="film-meta"><div><span>PROJECT</span><strong>Feature Film</strong></div><div><span>ARTIST</span><strong>Prapti Shrestha</strong></div><div><span>STATUS</span><strong>Shooting completed</strong></div></div><div className="film-actions"><button type="button" className="button button-light" onClick={() => onDetails(film)}>View Film Details <ArrowUpRight size={16} /></button>{film.videoUrl && <button type="button" className="film-watch" onClick={() => onWatch(film.videoUrl!)}><Play size={15} /> Watch Trailer</button>}</div></div></div></Reveal><p className="film-footnote">Additional film stills, posters and trailers will appear here when official media is available.</p></div></section>;
}

function Projects({ onDetails, onWatch }: { onDetails: (project: Project) => void; onWatch: (url: string) => void }) {
  const [category, setCategory] = useState<(typeof projectCategories)[number]>("All Projects");
  const rail = useRef<HTMLDivElement>(null);
  const visible = category === "All Projects" ? projects : projects.filter(project => project.category === category);
  const scroll = (direction: number) => rail.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  return <section id="projects" className="projects-section section-pad"><div className="page-container"><div className="projects-top"><SectionHeading eyebrow="03 / SELECTED WORK" title="Work in motion." intro="From screen acting to music-led performance, each project is part of an evolving creative story." /><div className="rail-controls" aria-label="Project carousel controls">{visible.length > 1 && <><button type="button" onClick={() => scroll(-1)} aria-label="Previous projects"><ArrowLeft size={18} /></button><button type="button" onClick={() => scroll(1)} aria-label="Next projects"><ArrowRight size={18} /></button></>}</div></div><div className="filter-list" role="group" aria-label="Filter projects">{projectCategories.map(item => <button type="button" key={item} className={category === item ? "active" : ""} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>{visible.length ? <div className="project-rail" ref={rail}>{visible.map(project => <article className="project-card" key={project.id}><div className="project-card-art">{project.image ? <Image src={project.image} alt={project.imageAlt || `${project.title} promotional image`} fill sizes="360px" /> : <div className="project-placeholder"><Film size={30} strokeWidth={1} /><span>FEATURE FILM</span><strong>{project.title}</strong><small>Official artwork forthcoming</small></div>}<span className="project-card-number">01 / SELECTED PROJECT</span></div><div className="project-card-body"><div><span className="project-card-category">{project.category}{project.year ? ` Â· ${project.year}` : ""}</span><h3>{project.title}</h3><p>{project.role}</p></div><div className="project-card-actions"><button type="button" onClick={() => onDetails(project)}>View Details <ArrowUpRight size={16} /></button>{project.videoUrl && <button type="button" onClick={() => onWatch(project.videoUrl!)}>Watch Video <Play size={15} /></button>}</div></div></article>)}</div> : <div className="empty-projects"><Sparkles size={24} strokeWidth={1.2} /><h3>{category} portfolio</h3><p>Verified project titles and media will be added here as they become available.</p></div>}<div className="volume-strip"><div><span>20+</span><p>Official music videos</p></div><div><span>30+</span><p>Cover videos with The Cartoonz Crew</p></div><p className="volume-note">Prapti&apos;s video experience spans camera performance, choreography and music-led storytelling. Individual credits will be published when confirmed.</p></div></div></section>;
}

function Dance() {
  return <section id="dance" className="dance-section section-pad"><div className="page-container dance-layout"><div><SectionHeading eyebrow="04 / DANCE & EXPERIENCE" title="Trained to perform." intro="Movement is at the heart of Prapti's artistic identity." /><Reveal><p className="dance-copy">Prapti has trained with The Cartoonz Crew Dance Studio and been a member of The Cartoonz Crew Junior since 2019. Her experience includes rehearsals, group routines, school and college stages, public events, music videos and choreographed performances.</p></Reveal><Reveal className="dance-timeline"><div><span>2019 â€” PRESENT</span><strong>The Cartoonz Crew Dance Studio</strong><p>Dance training across multiple styles.</p></div><div><span>2019 â€” PRESENT</span><strong>The Cartoonz Crew Junior</strong><p>Group performance and cover video experience.</p></div><div><span>TELEVISION</span><strong>Let Me Dance School Champ</strong><p>Reached the Top 50.</p></div></Reveal></div><Reveal className="dance-styles"><p className="eyebrow"><span className="eyebrow-line" />THE MOVEMENT VOCABULARY</p><h3>Dance styles</h3><div className="style-grid">{site.danceStyles.map((style, i) => <div className="style-tile" key={style}><span>0{i + 1}</span><strong>{style}</strong><ArrowUpRight size={19} strokeWidth={1.3} /></div>)}</div><p className="style-foot">A versatile foundation for stage, screen and choreographed storytelling.</p></Reveal></div></section>;
}

function Achievements() {
  return <section id="achievements" className="awards-section section-pad"><div className="page-container awards-layout"><div className="awards-intro"><SectionHeading eyebrow="05 / RECOGNITION" title="Milestones of dedication." intro="Recognition across performance, competition and sport." /><Reveal className="award-emblem"><Trophy size={54} strokeWidth={1.1} /><span>DISCIPLINE<br />MEETS EXPRESSION</span></Reveal></div><div className="award-list">{site.achievements.map((item, i) => <Reveal key={item.title} delay={i * 0.04} className="award-item"><span className="award-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><Award className="award-icon" size={22} strokeWidth={1.2} /></Reveal>)}</div></div></section>;
}

function Gallery({ onOpen }: { onOpen: (index: number) => void }) {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("All Photos");
  const visible = category === "All Photos" ? gallery : gallery.filter(image => image.category === category);
  return <section id="gallery" className="gallery-section section-pad"><div className="page-container"><SectionHeading eyebrow="06 / GALLERY" title="In every frame." intro="A growing collection of portraits, performance moments and character explorations." /><div className="filter-list gallery-filters" role="group" aria-label="Filter gallery">{galleryCategories.map(item => <button type="button" key={item} className={category === item ? "active" : ""} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>{visible.length ? <div className="gallery-grid">{visible.map(image => <button className="gallery-item" style={{ aspectRatio: `${image.width} / ${image.height}` }} type="button" key={image.id} onClick={() => onOpen(gallery.findIndex(item => item.id === image.id))} aria-label={`Open ${image.alt} in full screen`}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 100vw, 42vw" loading="lazy" /><span className="gallery-overlay"><span>{image.category}</span><strong>{image.caption || image.alt}</strong><ArrowUpRight size={21} /></span></button>)}<div className="gallery-editorial"><span className="gi-small">THE ART OF BECOMING</span><strong>Every role begins with a new perspective.</strong><p>More genuine portfolio imagery will join this collection as it is approved for publication.</p><span className="gallery-star">âœ³</span></div></div> : <div className="gallery-empty"><p>Verified {category.toLowerCase()} photographs will appear here when available.</p></div>}<Reveal className="character-looks"><div><p className="eyebrow"><span className="eyebrow-line" />CHARACTER LOOKS</p><h3>Many expressions.<br /><em>One artist.</em></h3></div><p>Future character portraits will explore different expressions, outfits and creative transformations as new photography becomes available.</p></Reveal></div></section>;
}

function GalleryDialog({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (index: number) => void }) {
  const image = gallery[index];
  const startX = useRef<number | null>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && gallery.length > 1) onChange((index - 1 + gallery.length) % gallery.length);
      if (event.key === "ArrowRight" && gallery.length > 1) onChange((index + 1) % gallery.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, onChange]);
  const touchStart = (event: TouchEvent) => { startX.current = event.touches[0]?.clientX ?? null; };
  const touchEnd = (event: TouchEvent) => {
    if (startX.current === null || gallery.length < 2) return;
    const difference = (event.changedTouches[0]?.clientX ?? startX.current) - startX.current;
    if (Math.abs(difference) > 50) onChange((index + (difference < 0 ? 1 : -1) + gallery.length) % gallery.length);
    startX.current = null;
  };
  return <Dialog onClose={onClose} label={`Gallery image: ${image.alt}`} className="lightbox-panel"><div className="lightbox-image" onTouchStart={touchStart} onTouchEnd={touchEnd}><Image src={image.src} alt={image.alt} fill sizes="90vw" /></div><div className="lightbox-caption"><span>{image.caption || image.category}</span><span>{index + 1} / {gallery.length}</span></div>{gallery.length > 1 && <div className="lightbox-nav"><button type="button" onClick={() => onChange((index - 1 + gallery.length) % gallery.length)} aria-label="Previous image"><ChevronLeft size={22} /></button><button type="button" onClick={() => onChange((index + 1) % gallery.length)} aria-label="Next image"><ChevronRight size={22} /></button></div>}</Dialog>;
}

function Collaborations() {
  return <section className="collab-section section-pad"><div className="page-container collab-layout"><div><p className="eyebrow"><span className="eyebrow-line" />07 / AVAILABLE FOR PROJECTS</p><h2>Let&apos;s create<br /><em>something extraordinary.</em></h2><p>Open to creative briefs, auditions and collaborations that make room for compelling stories and expressive work.</p><a href="#contact" className="button button-light">Send Professional Enquiry <ArrowUpRight size={16} /></a></div><div className="opportunity-grid">{site.opportunities.map(item => <span key={item}><Check size={14} />{item}</span>)}</div></div></section>;
}

function EnquiryForm() {
  const [note, setNote] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) || "").trim();
    const subject = `Professional enquiry: ${get("projectType")} â€” ${get("fullName")}`;
    const body = [
      `Full Name: ${get("fullName")}`,
      `Company / Production House: ${get("company") || "Not provided"}`,
      `Email Address: ${get("email")}`,
      `Contact Number: ${get("phone")}`,
      `Project Type: ${get("projectType")}`,
      "",
      "Project Description:",
      get("description")
    ].join("\n");
    setNote("Your email application is opening with the enquiry details. Please send the email there to complete your enquiry.");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return <form className="enquiry-form" onSubmit={submit}><div className="form-two"><label>Full Name <span>*</span><input name="fullName" type="text" autoComplete="name" required minLength={2} placeholder="Your full name" /></label><label>Company / Production House<input name="company" type="text" autoComplete="organization" placeholder="If applicable" /></label></div><div className="form-two"><label>Email Address <span>*</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label><label>Contact Number <span>*</span><input name="phone" type="tel" autoComplete="tel" required pattern="\+?(?:[0-9][ ()-]*){7,20}" title="Enter a valid phone number with at least 7 digits or symbols" placeholder="Your contact number" /></label></div><label>Project Type <span>*</span><select name="projectType" required defaultValue=""><option value="" disabled>Select a project type</option>{site.opportunities.map(item => <option key={item} value={item}>{item}</option>)}<option value="Other creative collaboration">Other creative collaboration</option></select></label><label>Project Description <span>*</span><textarea name="description" required minLength={15} rows={5} placeholder="Tell me about your project, schedule and creative brief" /></label><button className="button button-dark form-submit" type="submit">Submit Enquiry <Send size={15} /></button><p className="form-help">This opens your email app with your enquiry filled in. Send it from there to reach Prapti.</p>{note && <p className="form-note" role="status">{note}</p>}</form>;
}

function Contact() {
  return <section id="contact" className="contact-section section-pad"><div className="page-container"><SectionHeading eyebrow="08 / GET IN TOUCH" title="Make the first move." intro="For auditions, bookings and thoughtful creative collaborations." /><div className="contact-layout"><Reveal className="contact-info"><div className="contact-info-head"><span>PROFESSIONAL ENQUIRIES</span><h3>Let&apos;s talk about<br /><em>what&apos;s next.</em></h3></div><div className="contact-details"><div><Mail size={19} /><span><small>EMAIL</small><a href={`mailto:${site.email}`}>{site.email}</a></span></div><div><Phone size={19} /><span><small>PHONE</small><a href={`tel:${site.phoneHref}`}>{site.phone}</a></span></div><div><MapPin size={19} /><span><small>LOCATION</small><strong>{site.location}</strong></span></div></div><div className="contact-quick"><a href={`tel:${site.phoneHref}`}><Phone size={16} /> Call</a><a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp</a><a href={`mailto:${site.email}`}><Mail size={16} /> Email</a></div><p className="contact-signoff">Prapti Shrestha<br /><span>Dream. Perform. Inspire.</span></p></Reveal><Reveal className="contact-form-wrap"><p className="form-eyebrow">SEND AN ENQUIRY <span>â†—</span></p><EnquiryForm /></Reveal></div></div></section>;
}

function Footer() {
  return <footer className="footer"><div className="page-container"><div className="footer-main"><div><a href="#home" className="footer-brand">Prapti Shrestha<span>.</span></a><p>Actress Â· Model Â· Dancer Â· Performer<br />Kathmandu, Nepal</p></div><div className="footer-links"><span>EXPLORE</span><a href="#about">About</a><a href="#film-projects">Film & Projects</a><a href="#dance">Dance & Experience</a><a href="#achievements">Achievements</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></div><div className="footer-contact"><span>WORK TOGETHER</span><a href={`mailto:${site.email}`}>{site.email} <ArrowUpRight size={16} /></a><DownloadLink className="footer-download">Download Artist Portfolio</DownloadLink></div></div><div className="footer-bottom"><span>Â© {new Date().getFullYear()} Prapti Shrestha. All rights reserved.</span><span>Dream. Perform. Inspire.</span><a href="#home">Back to top â†‘</a></div></div></footer>;
}

export default function Portfolio() {
  const [detailProject, setDetailProject] = useState<Project | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const openVideo = (url: string) => { setDetailProject(null); setVideoUrl(url); };
  const videoId = videoUrl ? (() => { try { const parsed = new URL(videoUrl); if (parsed.hostname === "youtu.be") return parsed.pathname.slice(1); if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(parsed.hostname)) return parsed.searchParams.get("v") || parsed.pathname.split("/").at(-1); return null; } catch { return null; } })() : null;
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><Highlights /><About /><FilmFeature onDetails={setDetailProject} onWatch={openVideo} /><Projects onDetails={setDetailProject} onWatch={openVideo} /><Dance /><Achievements /><Gallery onOpen={setGalleryIndex} /><Collaborations /><Contact /></main><Footer />{detailProject && <ProjectDialog project={detailProject} onClose={() => setDetailProject(null)} onWatch={openVideo} />}{videoUrl && videoId && <Dialog onClose={() => setVideoUrl(null)} label="Project video" className="video-dialog"><iframe src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`} title="Project video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></Dialog>}{galleryIndex !== null && <GalleryDialog index={galleryIndex} onClose={() => setGalleryIndex(null)} onChange={setGalleryIndex} />}</>;
}
