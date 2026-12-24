import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Circle, MoveUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  { number: "01", name: "Brand strategy", detail: "Find the thing that makes you, unmistakably you. Then build on it.", tags: "Positioning · Research · Naming" },
  { number: "02", name: "Visual identity", detail: "A distinct point of view, made tangible at every touchpoint.", tags: "Identity · Art direction · Guidelines" },
  { number: "03", name: "Digital experiences", detail: "Thoughtful digital spaces that turn a first look into a lasting connection.", tags: "Websites · Product · Development" },
  { number: "04", name: "Campaigns & content", detail: "Stories with something to say, shaped to stay with people.", tags: "Campaigns · Editorial · Social" },
];

const projects = [
  { name: "Good Things Market", type: "Brand platform · E-commerce", color: "project-peach", symbol: "good things", number: "01" },
  { name: "Openhouse", type: "Strategy · Digital experience", color: "project-lilac", symbol: "ROOM TO GROW", number: "02" },
  { name: "Field Notes", type: "Identity · Packaging", color: "project-green", symbol: "FIELD / NOTES", number: "03" },
];

function Eyebrow({ children }) {
  return <span className="section-eyebrow"><span />{children}</span>;
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.color}`}>
      <div className="project-art">
        <span className="project-art-number">{project.number} / 03</span>
        <div className="project-art-stamp">{project.symbol}</div>
        <div className="project-art-shape project-art-shape-one" />
        <div className="project-art-shape project-art-shape-two" />
        <span className="project-art-caption">A NORTHSTAR ORIGINAL</span>
        <Link to="/work" className="project-view" aria-label={`Explore ${project.name}`}><ArrowUpRight size={17} /></Link>
      </div>
      <div className="project-card-caption"><div><h3>{project.name}</h3><span>{project.type}</span></div><ArrowUpRight size={16} /></div>
    </article>
  );
}

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-copy"><Eyebrow>SMALL STUDIO. BIG-PICTURE THINKING.</Eyebrow><h1>We make good<br />things <em>mean more.</em></h1><p>Northstar is an independent creative studio building distinct brands and digital experiences for a world ready for something better.</p><div className="hero-actions"><Link className="site-button site-button-dark" to="/work">Explore our work <ArrowRight size={16} /></Link><Link className="hero-text-link" to="/studio">A little about us <ArrowDown size={14} /></Link></div><div className="hero-footnote"><span><Circle size={7} fill="currentColor" /> INDEPENDENT BY NATURE</span><span>STRATEGY · DESIGN · DIGITAL</span></div></div>
        <div className="home-hero-art" aria-label="Abstract editorial still life illustration"><div className="hero-art-sun" /><div className="hero-art-arch"><div className="hero-art-arch-inner" /></div><div className="hero-art-disc" /><div className="hero-art-leaf hero-art-leaf-one" /><div className="hero-art-leaf hero-art-leaf-two" /><div className="hero-art-label">A GOOD PLACE<br />TO BEGIN <ArrowUpRight size={13} /></div><div className="hero-art-side">NORTHSTAR STUDIO · EST. 2016</div><div className="hero-art-spark">✳</div></div>
        <a className="scroll-cue" href="#intro"><span className="scroll-cue-line" /> A LITTLE FURTHER</a>
      </section>

      <section className="intro-section" id="intro"><div className="intro-aside"><Eyebrow>THE SHORT VERSION</Eyebrow><span>01 — 05</span></div><div className="intro-copy"><h2>We believe the best work starts with <em>paying attention.</em></h2><p>To the people behind the brief. The detail everyone else missed. The small, true thing that makes a brand matter. We bring strategy, design and a healthy amount of curiosity to every challenge.</p><Link className="inline-link" to="/studio">Get to know the studio <ArrowRight size={15} /></Link></div><div className="intro-mark">n<span>.</span></div></section>

      <section className="selected-work section-pad"><div className="section-heading"><div><Eyebrow>GOOD PEOPLE. GOOD PROJECTS.</Eyebrow><h2>A few things we&apos;ve <em>put out there.</em></h2></div><Link className="inline-link" to="/work">All the good stuff <ArrowRight size={15} /></Link></div><div className="project-grid">{projects.slice(0, 2).map((project) => <ProjectCard key={project.name} project={project} />)}</div></section>

      <section className="home-services"><div className="home-services-head"><Eyebrow>HOW WE CAN HELP</Eyebrow><h2>Thoughtful from<br />the <em>first hello.</em></h2><p>One close-knit team. The right people for the right problem. No handoffs into the void.</p><Link className="site-button site-button-light" to="/services">See what we do <ArrowRight size={15} /></Link></div><div className="home-services-list">{services.slice(0, 3).map((service) => <div className="home-service-row" key={service.number}><span>{service.number}</span><strong>{service.name}</strong><ArrowUpRight size={16} /></div>)}</div><span className="services-orbit services-orbit-one" /><span className="services-orbit services-orbit-two" /></section>

      <section className="closing-cta"><Eyebrow>YOUR NEXT CHAPTER LOOKS GOOD</Eyebrow><h2>So, what are you<br /><em>thinking about?</em></h2><Link className="site-button site-button-dark" to="/contact">Tell us a little <ArrowRight size={16} /></Link><span className="closing-star"><Asterisk size={78} strokeWidth={.8} /></span></section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <section className="inner-hero"><Eyebrow>A STUDIO WITH A POINT OF VIEW</Eyebrow><h1>Curious by nature.<br /><em>Intentional by design.</em></h1><p>We&apos;re a small independent studio for people making a positive mark on the world. Nice to meet you.</p><Link className="site-button site-button-dark" to="/contact">Come say hello <ArrowRight size={16} /></Link><span className="inner-hero-number">01 — WHO WE ARE</span></section>
      <section className="about-split"><div className="about-art"><div className="about-art-circle" /><span className="about-art-type">A LITTLE<br />MORE<br /><em>human.</em></span><Sparkles className="about-art-star" size={26} /><span className="about-art-caption">AN INDEPENDENT CREATIVE PRACTICE</span></div><div className="about-story"><Eyebrow>WHY WE SHOW UP</Eyebrow><h2>Good work isn&apos;t about being the loudest in the room.</h2><p>It&apos;s about asking better questions, listening a little harder and caring about the details. That&apos;s how we find the interesting bits—the honest, human truth at the heart of a business—and give them room to grow.</p><p>Since 2016, we&apos;ve helped ambitious teams turn clear thinking into meaningful brands. We work collaboratively, keep the process personal and believe the best partnerships feel like a good conversation.</p><Link className="inline-link" to="/work">A look at what we make <ArrowRight size={15} /></Link></div></section>
      <section className="values-section"><div className="section-heading"><div><Eyebrow>THE WAY WE SEE IT</Eyebrow><h2>A few things we <em>believe.</em></h2></div><span className="values-note">NOT RULES. JUST A GOOD PLACE TO START.</span></div><div className="values-grid"><article><span>01 / PEOPLE FIRST</span><h3>Listen before you leap.</h3><p>Every good idea starts with understanding who it&apos;s for and what matters to them.</p></article><article><span>02 / LESS, BUT BETTER</span><h3>Make every choice count.</h3><p>We look for clarity over clutter and meaning over another layer of polish.</p></article><article><span>03 / BETTER TOGETHER</span><h3>Leave room at the table.</h3><p>The best outcomes happen when the right people make things together.</p></article></div></section>
      <section className="about-cta"><p>Small team. Open minds.<br /><em>Always room for one more.</em></p><Link className="site-button site-button-dark" to="/contact">Meet your new collaborators <ArrowRight size={15} /></Link></section>
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <section className="inner-hero services-inner-hero"><Eyebrow>THINKING, MADE TANGIBLE</Eyebrow><h1>Good ideas need<br />good <em>company.</em></h1><p>We bring the right mix of clear thinking, thoughtful design and making-things-happen energy to every project.</p><Link className="site-button site-button-dark" to="/contact">Find your starting point <ArrowRight size={16} /></Link><span className="inner-hero-number">02 — WHAT WE DO</span></section>
      <section className="services-list-section"><div className="services-section-intro"><Eyebrow>FROM THE FIRST QUESTION TO THE LAST DETAIL</Eyebrow><h2>One considered<br />step at a <em>time.</em></h2><p>No off-the-shelf answers. Just the thinking and craft your particular challenge deserves.</p></div><div className="service-list">{services.map((service) => <article className="service-list-item" key={service.number}><span className="service-number">{service.number}</span><div className="service-copy"><h3>{service.name}</h3><p>{service.detail}</p><span>{service.tags}</span></div><ArrowUpRight className="service-arrow" size={19} /></article>)}</div></section>
      <section className="process-section"><Eyebrow>HOW THE GOOD STUFF HAPPENS</Eyebrow><h2>A little structure.<br /><em>A lot of room to think.</em></h2><div className="process-grid"><article><span>01 — LISTEN</span><h3>Start with a conversation.</h3><p>We get to know your people, your ambitions and what needs to change.</p></article><article><span>02 — FIND THE THREAD</span><h3>Make sense of the messy.</h3><p>We uncover the useful insight that turns a complicated brief into a clear direction.</p></article><article><span>03 — MAKE IT MATTER</span><h3>Build with intention.</h3><p>We design, test and refine together—until it feels right in the real world.</p></article></div></section>
      <section className="closing-cta"><Eyebrow>A GOOD PLACE TO BEGIN</Eyebrow><h2>Tell us what you<br /><em>would love to make.</em></h2><Link className="site-button site-button-dark" to="/contact">Let&apos;s make a plan <ArrowRight size={16} /></Link><span className="closing-star"><Asterisk size={78} strokeWidth={.8} /></span></section>
    </>
  );
}

export function WorkPage() {
  return (
    <>
      <section className="inner-hero work-inner-hero"><Eyebrow>A FEW GOOD COLLABORATIONS</Eyebrow><h1>Different worlds.<br /><em>Shared ambition.</em></h1><p>A selection of recent work made with people who believe there&apos;s always a more thoughtful way forward.</p><a className="hero-text-link" href="#selected-projects">Take a look <ArrowDown size={14} /></a><span className="inner-hero-number">03 — SELECTED WORK</span></section>
      <section className="all-work-section" id="selected-projects"><div className="work-section-heading"><Eyebrow>SELECTED COLLABORATIONS · 2022—2025</Eyebrow><span>A LITTLE OF EVERYTHING GOOD.</span></div><div className="project-grid project-grid-all">{projects.map((project) => <ProjectCard key={project.name} project={project} />)}</div><div className="work-note"><span>Each project starts with a good question.</span><Link className="inline-link" to="/contact">Have one for us? <ArrowRight size={15} /></Link></div></section>
      <section className="work-quote"><span>“</span><blockquote>The Northstar team understood not just what we wanted to say, but the feeling we wanted people to leave with.</blockquote><div><span className="quote-avatar">G</span><span><strong>Georgia M.</strong><small>Founder, Good Things Market</small></span></div><span className="quote-asterisk">✳</span></section>
      <section className="closing-cta"><Eyebrow>COULD BE A GOOD FIT</Eyebrow><h2>Next time, it<br /><em>could be you.</em></h2><Link className="site-button site-button-dark" to="/contact">Start a conversation <ArrowRight size={16} /></Link><span className="closing-star"><Asterisk size={78} strokeWidth={.8} /></span></section>
    </>
  );
}

export function ContactPage() {
  function startEmail(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`A little about ${form.get("name")}`);
    const body = encodeURIComponent(`Hi Northstar,\n\n${form.get("message")}\n\n${form.get("name")}\n${form.get("email")}`);
    window.location.href = `mailto:hello@northstar.studio?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section className="contact-hero"><div><Eyebrow>GOOD THINGS START WITH A HELLO</Eyebrow><h1>Well, this is<br /><em>a good start.</em></h1><p>A new project, a half-formed thought or just a question. Tell us a little and we&apos;ll take it from there.</p><a className="contact-email" href="mailto:hello@northstar.studio">hello@northstar.studio <ArrowUpRight size={17} /></a></div><div className="contact-stamp"><span>OPEN FOR<br />GOOD IDEAS</span><Sparkles size={22} /></div><span className="inner-hero-number">04 — SAY HELLO</span></section>
      <section className="contact-content"><form className="contact-form" onSubmit={startEmail}><Eyebrow>A FEW DETAILS TO GET US GOING</Eyebrow><h2>Tell us what you&apos;re<br /><em>thinking about.</em></h2><label>Your name<input name="name" placeholder="The name your friends use" required maxLength={100} /></label><label>Your email<input name="email" type="email" placeholder="you@somewhere.com" required maxLength={254} /></label><label>A little about it<textarea name="message" rows="4" placeholder="The big idea, the small question, whatever is on your mind..." required maxLength={3000} /></label><button className="site-button site-button-dark" type="submit">Open your email to send <ArrowRight size={15} /></button><span className="contact-form-note">Your email app will open with your message ready to send.</span></form><aside className="contact-aside"><div className="contact-aside-card"><span className="contact-pin">✳</span><Eyebrow>A REAL HUMAN WILL REPLY</Eyebrow><h3>Not a form black hole. Promise.</h3><p>We read everything that comes our way. Usually you&apos;ll hear back in a couple of working days.</p></div><div className="contact-aside-detail"><span>FIND OUR CORNER</span><p>Brooklyn, NY<br />Working everywhere.</p><a href="https://maps.google.com/?q=Brooklyn+NY" target="_blank" rel="noreferrer">Come say hello <MoveUpRight size={13} /></a></div><div className="contact-aside-detail"><span>FIND US ELSEWHERE</span><p>Instagram & LinkedIn<br />Occasional good things.</p></div></aside></section>
      <section className="contact-bottom-note"><span>Have an especially complicated brief?</span><a href="mailto:hello@northstar.studio">We like those, too. <ArrowRight size={14} /></a></section>
    </>
  );
}
