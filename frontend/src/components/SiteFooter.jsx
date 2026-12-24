import { ArrowRight, Instagram, Linkedin, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const footerLabels = {
  studio: "Our studio",
  services: "What we do",
  work: "Selected work",
  contact: "Contact",
};

export default function SiteFooter({ pages }) {
  return (
    <footer className="site-footer site-footer-marketing">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand" to="/"><span className="brand-mark">N</span><span>northstar<span className="brand-period">.</span></span></Link>
          <p>Independent thinking.<br />Unmistakable outcomes.</p>
          {pages.some(({ key }) => key === "contact") && <Link className="footer-contact-link" to="/contact">Have a good one in mind? <ArrowRight size={15} /></Link>}
        </div>
        <div className="footer-column"><span className="footer-label">EXPLORE</span>{pages.map(({ key, path }) => <Link key={key} to={path}>{footerLabels[key]}</Link>)}</div>
        <div className="footer-column"><span className="footer-label">SAY HELLO</span><a href="mailto:hello@northstar.studio">hello@northstar.studio <MoveUpRight size={12} /></a><span>Brooklyn, New York<br />Working everywhere.</span></div>
        <div className="footer-socials"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={17} /></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={17} /></a></div>
      </div>
      <div className="footer-legal"><span>© {new Date().getFullYear()} Northstar Studio. Thoughtfully made.</span><span>Good work, good people, always.</span>{pages.some(({ key }) => key === "contact") && <Link to="/contact">Get in touch <ArrowRight size={12} /></Link>}</div>
    </footer>
  );
}
