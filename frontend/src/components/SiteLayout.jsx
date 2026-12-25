import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowDown, ArrowRight, Check, ChevronDown, Menu, Moon, Plus, SlidersHorizontal, Sparkles, Sun, X } from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../services/api.js";
import Brand from "./Brand.jsx";
import ColorWheel from "./ColorWheel.jsx";
import SiteFooter from "./SiteFooter.jsx";
import { useAlerts } from "../context/AlertContext.jsx";
import { useThemeMode } from "../context/ThemeContext.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/studio", label: "Studio" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
];

const LAYOUT_STORAGE_KEY = "northstar-layout";
const DEFAULT_LAYOUT = { navbarActive: true, sidebarActive: false, footerActive: true };
const layoutSections = [
  ["navbarActive", "Top navigation"],
  ["sidebarActive", "Sidebar"],
  ["footerActive", "Footer"],
];

function readLayoutSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(LAYOUT_STORAGE_KEY) || "null");
    return Object.fromEntries(
      Object.entries(DEFAULT_LAYOUT).map(([key, defaultValue]) => [
        key,
        typeof saved?.[key] === "boolean" ? saved[key] : defaultValue,
      ]),
    );
  } catch {
    return DEFAULT_LAYOUT;
  }
}

function LayoutMenu({ layout, onToggle, error, pages, pagePlacements, onTogglePage, pageSettingsError }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="layout-menu-wrap">
      <button className={`layout-trigger ${open ? "layout-trigger-open" : ""}`} onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <SlidersHorizontal size={14} /><span>Layout</span>
      </button>
      {open && <div className="layout-menu" role="group" aria-label="Customize site layout">
        <div className="layout-menu-heading">
          <div><span className="section-eyebrow">MAKE IT YOURS</span><strong>Site layout</strong></div>
          <button onClick={() => setOpen(false)} aria-label="Close layout settings"><X size={15} /></button>
        </div>
        {layoutSections.map(([key, label]) => (
          <div className="layout-setting" key={key}>
            <span>{label}</span>
            <button
              className={`layout-switch ${layout[key] ? "layout-switch-active" : ""}`}
              type="button"
              role="switch"
              aria-label={label}
              aria-checked={layout[key]}
              onClick={() => onToggle(key)}
            >
              {layout[key] ? "Active" : "Inactive"}
            </button>
          </div>
        ))}
        <div className="layout-menu-section-label">PAGE LINKS</div>
        <div className="page-placement-grid">
          <div className="page-placement-heading"><span>Page</span><span>Navbar</span><span>Sidebar</span><span>Footer</span></div>
          {pages.map(({ key, label }) => (
            <div className="page-placement-row" key={key}>
              <span className="page-placement-label">{label}</span>
              {["navbar", "sidebar", "footer"].map((area) => (
                <button
                  key={area}
                  className={`page-placement-switch ${pagePlacements[key][area] ? "page-placement-switch-active" : ""}`}
                  type="button"
                  role="switch"
                  aria-label={`${label} in ${area}`}
                  aria-checked={pagePlacements[key][area]}
                  onClick={() => onTogglePage(key, area)}
                >
                  {pagePlacements[key][area] ? "Active" : "Inactive"}
                </button>
              ))}
            </div>
          ))}
        </div>
        {(error || pageSettingsError) && <p className="layout-menu-error" role="alert">{error || pageSettingsError}</p>}
        <div className="layout-menu-foot">Your choices are saved in this browser.</div>
      </div>}
    </div>
  );
}

const colorFields = [
  ["primaryColor", "Primary"],
  ["secondaryColor", "Secondary"],
  ["accentColor", "Accent"],
  ["surfaceColor", "Background"],
  ["textColor", "Text"],
];
const blankTheme = {
  name: "",
  description: "",
  category: "Calm",
  primaryColor: "#758779",
  secondaryColor: "#344137",
  accentColor: "#D4A373",
  surfaceColor: "#F5F2EB",
  textColor: "#252923",
};

function ThemeEditor({ theme, onClose, onSave, saving, error }) {
  const [form, setForm] = useState(theme || blankTheme);
  const [selectedColor, setSelectedColor] = useState(colorFields[0][0]);
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const selectedLabel = colorFields.find(([field]) => field === selectedColor)?.[1] || "Primary";

  return createPortal(
    <div className="appearance-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="appearance-editor" role="dialog" aria-modal="true" aria-labelledby="appearance-editor-title">
        <div className="appearance-editor-heading">
          <div><span className="section-eyebrow">MAKE IT FEEL LIKE YOURS</span><h2 id="appearance-editor-title">{theme ? "Edit your palette" : "Create a palette"}</h2></div>
          <button className="appearance-close" onClick={onClose} aria-label="Close appearance editor"><X size={19} /></button>
        </div>
        <form className="appearance-form" onSubmit={(event) => { event.preventDefault(); onSave(form); }}>
          <label>Palette name<input value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="e.g. Sunday morning" maxLength={48} required autoFocus /></label>
          <label>A little description<input value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="A feeling, a place, a little inspiration" maxLength={120} /></label>
          <label>Inspiration<select value={form.category} onChange={(event) => update("category", event.target.value)}>{["Calm", "Warm", "Vibrant", "Minimal"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <section className="palette-wheel-section" aria-label="Choose your five palette colors">
            <div className="palette-wheel-heading"><span>YOUR FIVE COLORS</span><span>SELECT A COLOR TO EDIT</span></div>
            <div className="palette-color-options">{colorFields.map(([key, label], index) => <button className={`palette-color-option ${selectedColor === key ? "palette-color-option-selected" : ""}`} type="button" key={key} onClick={() => setSelectedColor(key)} aria-pressed={selectedColor === key} aria-label={`Edit ${label} color, ${form[key]}`}>
              <span className="palette-option-swatch" style={{ backgroundColor: form[key] }}>{selectedColor === key && <Check size={14} />}</span>
              <span>{label}</span>
              <small>0{index + 1}</small>
            </button>)}</div>
            <div className="selected-palette-color"><span className="selected-palette-color-dot" style={{ backgroundColor: form[selectedColor] }} /><span>Edit <strong>{selectedLabel}</strong></span><code>{form[selectedColor].toUpperCase()}</code></div>
            <ColorWheel key={selectedColor} label={selectedLabel} value={form[selectedColor]} onChange={(value) => update(selectedColor, value)} />
          </section>
          {error && <p className="appearance-error" role="alert">{error}</p>}
          <div className="appearance-actions"><button type="button" className="appearance-cancel" onClick={onClose}>Cancel</button><button type="submit" className="appearance-save" disabled={saving}>{saving ? "Saving..." : theme ? "Save changes" : "Create palette"} <ArrowRight size={15} /></button></div>
        </form>
      </section>
    </div>,
    document.body,
  );
}

function AppearanceMenu({ session }) {
  const navigate = useNavigate();
  const { alert, confirm } = useAlerts();
  const { darkMode } = useThemeMode();
  const [open, setOpen] = useState(false);
  const [themes, setThemes] = useState([]);
  const [error, setError] = useState("");
  const [editor, setEditor] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!session?.token) {
      setThemes([]);
      setError("");
      return undefined;
    }
    apiRequest("/themes", { token: session.token })
      .then((data) => { if (!cancelled) { setThemes(data); setError(""); } })
      .catch((requestError) => { if (!cancelled) setError(requestError.message); });
    return () => { cancelled = true; };
  }, [session?.token]);

  useEffect(() => {
    const active = themes.find((theme) => theme.isActive);
    const root = document.documentElement;
    root.style.setProperty("--theme-primary", active?.primaryColor || "#758779");
    root.style.setProperty("--theme-secondary", active?.secondaryColor || "#344137");
    root.style.setProperty("--theme-accent", active?.accentColor || "#D4A373");
    root.style.setProperty(
      "--theme-background",
      darkMode ? "#171c19" : (active?.surfaceColor || "#FBFAF7"),
    );
    root.style.setProperty(
      "--theme-surface",
      darkMode ? "#202721" : (active?.surfaceColor || "#F5F2EB"),
    );
    root.style.setProperty(
      "--theme-text",
      darkMode ? "#EDF0EC" : (active?.textColor || "#252923"),
    );
  }, [themes, darkMode]);

  async function reload() {
    const data = await apiRequest("/themes", { token: session.token });
    setThemes(data);
    setError("");
  }

  async function activate(theme) {
    try {
      await apiRequest(`/themes/${theme._id}/activate`, { method: "PATCH", token: session.token });
      await reload();
      alert(`"${theme.name}" is now active.`, "success");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function save(form) {
    setSaving(true);
    try {
      await apiRequest(editor.theme ? `/themes/${editor.theme._id}` : "/themes", {
        method: editor.theme ? "PUT" : "POST",
        token: session.token,
        body: JSON.stringify(form),
      });
      await reload();
      setEditor(null);
      alert(editor.theme ? "Palette updated." : "Palette created.", "success");
    } catch (requestError) {
      setEditor((current) => ({ ...current, error: requestError.message }));
    } finally {
      setSaving(false);
    }
  }

  async function remove(theme) {
    const shouldDelete = await confirm(`Delete your "${theme.name}" palette? This cannot be undone.`, "Delete palette?", "Delete palette");
    if (!shouldDelete) return;
    try {
      await apiRequest(`/themes/${theme._id}`, { method: "DELETE", token: session.token });
      await reload();
      alert(`"${theme.name}" was deleted.`, "warning");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <div className="appearance-wrap">
      <button className={`appearance-trigger ${open ? "appearance-trigger-open" : ""}`} onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <span className="appearance-trigger-mark"><Sparkles size={15} /></span><span className="appearance-trigger-label">Appearance</span><ChevronDown size={14} className="appearance-chevron" />
      </button>
      {open && <div className="appearance-menu">
        <div className="appearance-menu-heading"><div><span className="section-eyebrow">YOUR SPACE, YOUR WAY</span><strong>Choose your colors</strong></div><button onClick={() => setOpen(false)} aria-label="Close appearance menu"><X size={16} /></button></div>
        {!session?.token ? (
          <div className="appearance-signin"><p>Sign in to save and switch between your own color palettes.</p><button onClick={() => { setOpen(false); navigate("/login"); }}>Sign in to personalize <ArrowRight size={14} /></button></div>
        ) : <>
          {error && <p className="appearance-menu-error" role="alert">{error}</p>}
          <div className="appearance-theme-list">
            {themes.map((theme) => <div className="appearance-theme-row" key={theme._id}>
              <button className="appearance-theme-select" onClick={() => activate(theme)} aria-label={`Use ${theme.name} palette`}>
                <span className="appearance-swatches" aria-label="Five-color palette">{[theme.primaryColor, theme.secondaryColor, theme.accentColor, theme.surfaceColor, theme.textColor].map((color) => <i key={color} style={{ backgroundColor: color }} />)}</span>
                <span className="appearance-theme-name">{theme.name}<small>{theme.category}</small></span>
                {theme.isActive && <Check size={16} className="appearance-active-check" />}
              </button>
              <div className="appearance-theme-actions"><button onClick={() => setEditor({ theme })}>Edit</button><button onClick={() => remove(theme)}>Delete</button></div>
            </div>)}
            {!themes.length && !error && <p className="appearance-empty">Your saved palettes will appear here.</p>}
          </div>
          <button className="appearance-add" onClick={() => setEditor({ theme: null })}><Plus size={15} /> Create a palette</button>
        </>}
        <div className="appearance-menu-foot"><span>Palettes are personal and saved to your account.</span><ArrowDown size={13} /></div>
      </div>}
      {editor && <ThemeEditor theme={editor.theme} error={editor.error} saving={saving} onClose={() => setEditor(null)} onSave={save} />}
    </div>
  );
}

export default function SiteLayout({ pagePlacements, pages, onTogglePage, pageSettingsError }) {
  const { session, signOut } = useAuth();
  const { darkMode, toggleDarkMode } = useThemeMode();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [layout, setLayout] = useState(readLayoutSettings);
  const [layoutError, setLayoutError] = useState("");
  const location = useLocation();
  const navbarLinks = links.filter(({ to }) => pages.find((page) => page.path === to && pagePlacements[page.key].navbar));
  const sidebarLinks = links.filter(({ to }) => pages.find((page) => page.path === to && pagePlacements[page.key].sidebar));
  const footerLinks = pages.filter(({ key }) => pagePlacements[key].footer);
  const layoutMenuProps = {
    layout,
    onToggle: toggleLayout,
    error: layoutError,
    pages,
    pagePlacements,
    onTogglePage,
    pageSettingsError,
  };

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  function toggleLayout(key) {
    const next = { ...layout, [key]: !layout[key] };
    setLayout(next);
    try {
      localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(next));
      setLayoutError("");
    } catch {
      setLayoutError("Your layout change could not be saved in this browser.");
    }
  }

  return (
    <div className={`marketing-site${layout.sidebarActive ? " marketing-site-with-sidebar" : ""}`}>
      <div className="announcement-bar"><span><span className="announcement-star">✳</span> Independent creative studio · Brooklyn & everywhere</span><a href="mailto:hello@northstar.studio">A new idea starts here <ArrowRight size={13} /></a></div>
      <div className="marketing-frame">
        {layout.sidebarActive && <aside className="custom-sidebar" aria-label="Sidebar navigation">
          <Brand />
          <span className="custom-sidebar-label">EXPLORE</span>
          <nav className="custom-sidebar-nav" aria-label="Sidebar">
            {sidebarLinks.map(({ to, label, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `custom-sidebar-link${isActive ? " custom-sidebar-link-active" : ""}`}>{label}</NavLink>)}
          </nav>
        </aside>}
        <div className="marketing-content">
          <header className="marketing-header">
            <div className="marketing-header-inner">
              <Brand />
              <div className="mobile-header-controls">
                <LayoutMenu {...layoutMenuProps} />
                <button className="mode-toggle" type="button" onClick={toggleDarkMode} aria-label={darkMode ? "Use light mode" : "Use dark mode"} title={darkMode ? "Light mode" : "Dark mode"}>
                  {darkMode ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                {layout.navbarActive && <button className="mobile-nav-toggle" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen}>{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button>}
              </div>
              <nav className={`marketing-nav ${mobileOpen ? "marketing-nav-open" : ""}`} aria-label="Main navigation" hidden={!layout.navbarActive}>
                {navbarLinks.map(({ to, label, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `marketing-nav-link${isActive ? " marketing-nav-link-active" : ""}`}>{label}</NavLink>)}
                <div className="mobile-nav-extra"><AppearanceMenu session={session} />{session?.token ? <button className="mobile-account-link" onClick={signOut}>Sign out</button> : <NavLink to="/login" className="mobile-account-link">Sign in</NavLink>}</div>
              </nav>
              <div className="header-actions"><button className="mode-toggle" type="button" onClick={toggleDarkMode} aria-label={darkMode ? "Use light mode" : "Use dark mode"} title={darkMode ? "Light mode" : "Dark mode"}>{darkMode ? <Sun size={16} /> : <Moon size={16} />}</button><AppearanceMenu session={session} /><LayoutMenu {...layoutMenuProps} />{session?.token ? <button className="header-signin" onClick={signOut}>Sign out <ArrowRight size={14} /></button> : <NavLink className="header-signin" to="/login">Sign in <ArrowRight size={14} /></NavLink>}{pagePlacements.contact.navbar && <NavLink className="header-cta" to="/contact">Let&apos;s talk <ArrowRight size={15} /></NavLink>}</div>
            </div>
          </header>
          <main className="marketing-main"><Outlet /></main>
          {layout.footerActive && <SiteFooter pages={footerLinks} />}
        </div>
      </div>
    </div>
  );
}
