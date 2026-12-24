import { useState } from "react";
import { ArrowRight, Check, Eye, EyeOff, Layers3, Palette, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import Brand from "../components/Brand.jsx";
import { useAlerts } from "../context/AlertContext.jsx";
import { useThemeMode } from "../context/ThemeContext.jsx";
import { Moon, Sun } from "lucide-react";

const previews = [
  { name: "Sunday", colors: ["#60766b", "#d9a876", "#f2eee7"] },
  { name: "After hours", colors: ["#6e66ad", "#e69279", "#242338"] },
  { name: "First light", colors: ["#d78067", "#e9c16e", "#f8f2e7"] },
];

export default function LoginPage() {
  const { signIn, signUp } = useAuth();
  const { alert } = useAlerts();
  const { darkMode, toggleDarkMode } = useThemeMode();
  const [registering, setRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const details = {
      name: form.get("name")?.toString().trim(),
      email: form.get("email")?.toString().trim(),
      password: form.get("password")?.toString(),
    };
    try {
      if (registering) {
        await signUp(details);
        alert("Account created. Welcome to Northstar.", "success");
      } else {
        await signIn({ email: details.email, password: details.password });
        alert("Welcome back.", "success");
      }
    } catch (requestError) {
      setError(requestError.message);
      alert(requestError.message, "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <button className="auth-mode-toggle mode-toggle" type="button" onClick={toggleDarkMode} aria-label={darkMode ? "Use light mode" : "Use dark mode"}>
        {darkMode ? <Sun size={17} /> : <Moon size={17} />}
      </button>
      <section className="auth-showcase">
        <Brand light />
        <div className="showcase-content">
          <span className="showcase-kicker"><Sparkles size={14} /> GOOD PEOPLE. GOOD IDEAS.</span>
          <h1>Make a little<br />room for<br /><em>better.</em></h1>
          <p>A small independent studio for thoughtful brands, meaningful stories and better digital things.</p>
          <div className="preview-stack">
            {previews.map((preview) => (
              <div className="preview-card" key={preview.name}>
                <span className="preview-dot" style={{ backgroundColor: preview.colors[0] }} />
                <span className="preview-name">{preview.name}</span>
                <span className="preview-swatches">
                  {preview.colors.map((color) => <i key={color} style={{ backgroundColor: color }} />)}
                </span>
                <Check size={15} className="preview-check" />
              </div>
            ))}
          </div>
          <div className="showcase-note"><ShieldCheck size={16} /> Independent thinking. Unmistakable outcomes.</div>
        </div>
        <div className="showcase-orb showcase-orb-one" />
        <div className="showcase-orb showcase-orb-two" />
        <div className="showcase-grain" />
      </section>

      <section className="auth-panel">
        <div className="auth-mobile-brand"><Brand /></div>
        <div className="auth-form-wrap">
          <div className="auth-heading">
            <span className="eyebrow">NORTHSTAR STUDIO</span>
            <h2>{registering ? "Good to meet you." : "Welcome back."}</h2>
            <p>{registering ? "Create an account to save your own colors and make this space feel like you." : "Sign in to pick up right where your creative journey left off."}</p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            {registering && (
              <label className="field-label">Your name
                <input className="text-input" name="name" type="text" placeholder="e.g. Alex Morgan" autoComplete="name" minLength={2} maxLength={60} required />
              </label>
            )}
            <label className="field-label">Email address
              <input className="text-input" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            </label>
            <label className="field-label">Password
              <span className="password-field">
                <input className="text-input" name="password" type={showPassword ? "text" : "password"} placeholder="At least 8 characters" autoComplete={registering ? "new-password" : "current-password"} minLength={registering ? 8 : undefined} required />
                <button className="password-toggle" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>
            {error && <div className="form-error" role="alert">{error}</div>}
            <button className="button button-dark auth-submit" type="submit" disabled={loading}>
              {loading ? "One moment..." : registering ? "Create your account" : "Sign in"}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>
          <div className="auth-switch">
            {registering ? "Already have an account?" : "New around here?"}{" "}
            <button type="button" onClick={() => { setRegistering((value) => !value); setError(""); }}>
              {registering ? "Sign in" : "Create an account"}
            </button>
          </div>
          <div className="auth-trust">
            <span><Palette size={15} /> Made for your eyes</span>
            <span><Layers3 size={15} /> Yours to organize</span>
          </div>
        </div>
        <footer className="auth-footer"><span>© {new Date().getFullYear()} Northstar Studio</span><span>Good work, good people, always.</span></footer>
      </section>
    </main>
  );
}
