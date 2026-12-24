import { useEffect, useState } from "react";
import "./App.css";
import GameContainer from "./components/GameContainer";
import Footer from "./components/Footer";
import AboutPage from "./components/pages/AboutPage";
import HowToPlayPage from "./components/pages/HowToPlayPage";
import FAQPage from "./components/pages/FAQPage";
import ContactPage from "./components/pages/ContactPage";
import PrivacyPage from "./components/pages/PrivacyPage";
import TermsPage from "./components/pages/TermsPage";
import CookiePreferences from "./components/CookiePreferences";

const pages = {
  about: AboutPage,
  "how-to-play": HowToPlayPage,
  faq: FAQPage,
  contact: ContactPage,
  privacy: PrivacyPage,
  terms: TermsPage,
};

const getPage = () => {
  const route = window.location.pathname.replace(/^\/|\/$/g, "");
  return pages[route] ? route : null;
};

function App() {
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    const handleRouteChange = () => setPage(getPage());
    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, []);

  const Page = page ? pages[page] : null;

  return (
    <div className="App">
      <main className="main">{Page ? <Page /> : <GameContainer />}</main>
      <Footer />
      <CookiePreferences />
    </div>
  );
}

export default App;
