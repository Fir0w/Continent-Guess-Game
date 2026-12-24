import "./InfoPage.css";

const InfoPage = ({ eyebrow, title, intro, sections }) => (
  <article className="infoPage">
    <header className="infoPageHeader">
      <span className="infoPageEyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {intro && <p className="infoPageIntro">{intro}</p>}
    </header>

    <div className="infoPageSections">
      {sections.map(({ heading, text }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
    </div>

    <a
      className="pageBackLink"
      href="/"
      onClick={(event) => {
        event.preventDefault();
        window.history.pushState({}, "", "/");
        window.dispatchEvent(new PopStateEvent("popstate"));
      }}
    >
      ← Back to game
    </a>
  </article>
);

export default InfoPage;
