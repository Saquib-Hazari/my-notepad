import { FaDiscord, FaInstagram, FaXTwitter } from "react-icons/fa6";
import Todos from "./components/Todos";

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/", icon: FaInstagram },
  { label: "X", href: "https://x.com/", icon: FaXTwitter },
  { label: "Discord", href: "https://discord.com/", icon: FaDiscord },
];

const App = () => {
  return (
    <main className="page-shell">
      <div className="glow glow--pink" aria-hidden="true" />
      <div className="glow glow--blue" aria-hidden="true" />
      <div className="glow glow--lime" aria-hidden="true" />
      <section className="page-content" aria-labelledby="page-title">
        <header className="hero">
          <h1 id="page-title">My Notepad</h1>
          <p>
            Organise your thoughts, take small steps, and make progress every
            day.
          </p>
        </header>
        <Todos />
      </section>
      <footer className="site-footer">
        <p>Created by Dev_leopard</p>
        <div className="social-links">
          <span>Follow me</span>
          <nav aria-label="Social links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <p>This notepad is reserved by Dev_leopard 2026</p>
      </footer>
    </main>
  );
};

export default App;
