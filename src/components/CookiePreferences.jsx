import { useEffect, useState } from "react";
import "./CookiePreferences.css";

const COOKIE_PREFERENCE_KEY = "cookie-preference";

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
  const [preference, setPreference] = useState(() =>
    typeof window === "undefined"
      ? null
      : localStorage.getItem(COOKIE_PREFERENCE_KEY),
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (preference !== "accepted") return;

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
  }, [preference]);

  const acceptCookies = () => {
    localStorage.setItem(COOKIE_PREFERENCE_KEY, "accepted");
    setPreference("accepted");
    setIsModalOpen(false);
  };

  const rejectCookies = () => {
    localStorage.setItem(COOKIE_PREFERENCE_KEY, "rejected");
    setPreference("rejected");
    document.getElementById("google-tag-manager")?.remove();
    document.getElementById("google-ad-manager")?.remove();
    setIsModalOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className="cookiePreferencesLink"
        onClick={() => setIsModalOpen(true)}
        aria-haspopup="dialog"
      >
        Cookies
      </button>

      {isModalOpen && (
        <div
          className="cookieModalBackdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsModalOpen(false);
          }}
        >
          <div
            className="cookieModal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
          >
            <h2 id="cookie-modal-title">Cookie preferences</h2>
            <p>
              Choose whether to allow non-essential cookies used for analytics
              and advertising.
            </p>
            <a href="/privacy" onClick={() => setIsModalOpen(false)}>
              Read our Privacy Policy
            </a>
            <div className="cookieModalActions">
              <button type="button" onClick={rejectCookies}>
                Reject
              </button>
              <button type="button" onClick={acceptCookies}>
                Accept
              </button>
            </div>
            <small>
              Current preference: {
                preference === "accepted"
                  ? "Accepted"
                  : preference === "rejected"
                    ? "Rejected"
                    : "Not selected"
              }
            </small>
          </div>
        </div>
      )}
    </>
  );
};

export default CookiePreferences;
