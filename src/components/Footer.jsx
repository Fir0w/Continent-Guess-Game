import "./Footer.css";
import CookiePreferences from "./CookiePreferences";

const navigate = (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  const href = event.currentTarget.getAttribute("href");
  window.history.pushState({}, "", href);
  window.dispatchEvent(new PopStateEvent("popstate"));
};

const Footer = () => (
  <footer className="footer">
    <nav className="footerLinks" aria-label="Footer navigation">
      <a href="/about" onClick={navigate}>About</a>
      <a href="/how-to-play" onClick={navigate}>How to Play</a>
      <a href="/faq" onClick={navigate}>FAQ</a>
      <a href="/geography-guide" onClick={navigate}>Geography Guide</a>
      <a href="/regional-models" onClick={navigate}>Regional Models</a>
      <a href="/contact" onClick={navigate}>Contact</a>
      <a href="/privacy" onClick={navigate}>Privacy</a>
      <a href="/terms" onClick={navigate}>Terms</a>
      <CookiePreferences />
    </nav>
  </footer>
);

export default Footer;
