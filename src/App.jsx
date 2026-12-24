import { useEffect, useState } from "react";
import "./App.css";
import GameContainer from "./components/GameContainer";
import Footer from "./components/Footer";
import AboutPage from "./components/pages/AboutPage";
import ContactPage from "./components/pages/ContactPage";
import PrivacyPage from "./components/pages/PrivacyPage";
import TermsPage from "./components/pages/TermsPage";

const pages = {
  about: AboutPage,
  contact: ContactPage,
  privacy: PrivacyPage,
  terms: TermsPage,
};

const getPage = () => {
  const pathname =
    typeof window === "undefined"
      ? globalThis.__PRERENDER_ROUTE__ || "/"
      : window.location.pathname;
  const route = pathname.replace(/^\/|\/$/g, "");
  return pages[route] ? route : null;
};

const pageMetadata = {
  about: ["About Continent Guess Game", "Learn about the purpose and scope of the continent geography quiz."],
  contact: ["Contact Continent Guess Game", "Support and content-reporting information for Continent Guess Game."],
  privacy: ["Privacy Policy", "Privacy, cookies, analytics, advertising, and third-party services policy."],
  terms: ["Terms of Use", "Terms and limitations for using Continent Guess Game."],
};

const setDocumentMetadata = (page) => {
  const [title, description] = pageMetadata[page] || [
    "Continent Guess Game | Geography Quiz",
    "Play a quick continent geography quiz and practice matching countries and regions to continents.",
  ];
  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);
};

function App() {
  const [page, setPage] = useState(getPage);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const route = window.location.pathname.replace(/^\/|\/$/g, "");
      if (route && !pages[route]) {
        window.location.replace("/");
        return;
      }
    }

    const handleRouteChange = () => {
      const nextPage = getPage();
      setPage(nextPage);
      setDocumentMetadata(nextPage);
    };
    setDocumentMetadata(page);
    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, [page]);

  const Page = page ? pages[page] : null;

  const navigate = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const href = event.currentTarget.getAttribute("href");
    window.history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <div className="App">
      <header className="siteHeader">
        <a className="brand" href="/" onClick={navigate}>
          <span className="brandMark">CG</span>
          <span>Continent Game</span>
        </a>
        <nav className="headerNav" aria-label="Primary navigation">
          <a href="/" onClick={navigate}>Game</a>
          <a href="/about" onClick={navigate}>About</a>
        </nav>
      </header>
      <main className="main">{Page ? <Page /> : <GameContainer />}</main>
      <Footer />
    </div>
  );
}

export default App;
