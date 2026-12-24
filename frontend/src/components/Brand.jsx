import { Sparkles } from "lucide-react";

export default function Brand({ light = false }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="/" aria-label="Northstar home">
      <span className="brand-mark"><Sparkles size={18} strokeWidth={2.2} /></span>
      <span>northstar<span className="brand-period">.</span></span>
    </a>
  );
}
