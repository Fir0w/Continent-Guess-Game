import { useEffect, useState } from "react";
import "./CookiePreferences.css";

const COOKIE_PREFERENCE_KEY = "cookie-opt-out";

const loadScript = (id, src, attributes = {}) => {
  if (document.getElementById(id)) return;

  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  Object.entries(attributes).forEach(([name, value]) => {
    script.setAttribute(name, value);
  });
  document.head.appendChild(script);
};

const CookiePreferences = () => {
  const [optedOut, setOptedOut] = useState(
    () => localStorage.getItem(COOKIE_PREFERENCE_KEY) === "true",
  );

  useEffect(() => {
    if (optedOut) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag() {
        window.dataLayer.push(arguments);
      };
    window.gtag("js", new Date());
    loadScript(
      "google-tag-manager",
      "https://www.googletagmanager.com/gtm.js?id=GTM-WQSGL2H8",
    );
    loadScript(
      "google-ad-manager",
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9116380709211585",
      { crossorigin: "anonymous" },
    );
  }, [optedOut]);

  const optOut = () => {
    localStorage.setItem(COOKIE_PREFERENCE_KEY, "true");
    setOptedOut(true);
    document.getElementById("google-tag-manager")?.remove();
    document.getElementById("google-ad-manager")?.remove();
  };

  const allowCookies = () => {
    localStorage.removeItem(COOKIE_PREFERENCE_KEY);
    setOptedOut(false);
  };

  return (
    <div className="cookiePreferences" role="group" aria-label="Cookie preferences">
      <span>{optedOut ? "Non-essential cookies: off" : "Non-essential cookies: on"}</span>
      {optedOut ? (
        <button type="button" onClick={allowCookies}>
          Allow cookies
        </button>
      ) : (
        <button type="button" onClick={optOut}>
          Opt out of cookies
        </button>
      )}
    </div>
  );
};

export default CookiePreferences;
