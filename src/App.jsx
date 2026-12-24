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
import GeographyGuidePage from "./components/pages/GeographyGuidePage";
import RegionalModelsPage from "./components/pages/RegionalModelsPage";

const pages = {
  about: AboutPage,
  "how-to-play": HowToPlayPage,
  faq: FAQPage,
  contact: ContactPage,
  privacy: PrivacyPage,
  terms: TermsPage,
  "geography-guide": GeographyGuidePage,
  "regional-models": RegionalModelsPage,
};

const getPage = () => {
  const route = window.location.pathname.replace(/^\/|\/$/g, "");
  return pages[route] ? route : null;
};

const pageMetadata = {
  about: ["About Continent Guess Game", "Learn about the purpose and scope of the continent geography quiz."],
  "how-to-play": ["How to Play", "A guide to rounds, answers, replay, and effective geography study."],
  faq: ["Frequently Asked Questions", "Answers about geography classifications, accounts, and game scope."],
  contact: ["Contact Continent Guess Game", "Support and content-reporting information for Continent Guess Game."],
  privacy: ["Privacy Policy", "Privacy, cookies, analytics, advertising, and third-party services policy."],
  terms: ["Terms of Use", "Terms and limitations for using Continent Guess Game."],
  "geography-guide": ["World Geography Guide", "Original learning notes on continents, regions, countries, and geographic classification."],
  "regional-models": ["Regional Geography Models", "How geographic, cultural, and classroom models can differ."],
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

  return (
    <div className="App">
      <main className="main">{Page ? <Page /> : <GameContainer />}</main>
      <Footer />
    </div>
  );
}

export default App;
