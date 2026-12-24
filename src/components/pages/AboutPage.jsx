import InfoPage from "./InfoPage";

const AboutPage = () => (
  <InfoPage
    eyebrow="About the game"
    title="Explore the world"
    intro="Continent Guess Game is an independent geography learning project created to make practicing country-to-continent associations quick and approachable."
    sections={[
      {
        heading: "How it works",
        text: "A prompt presents a country or region and answer choices. Players choose the continent they believe applies, then continue through the round and see their final result.",
      },
      {
        heading: "Learning value",
        text: "Short repeated sessions can reinforce location associations and reveal geographic categories that are easy to confuse, such as nearby regions that belong to different conventional continent groupings.",
      },
      {
        heading: "Scope and terminology",
        text: "The project uses a simplified educational model of continents and countries. Regional classifications can differ depending on geographic, cultural, political, or classroom conventions.",
      },
      {
        heading: "Quick and accessible",
        text: "The game is intended to work on desktop and mobile browsers without account registration. It is designed for brief sessions at home, school, or while studying.",
      },
      {
        heading: "Operator identity",
        text: "The public-facing operator or organization name has not yet been supplied. Until that identity is published accurately here and on Contact/Policy pages, the site should not be represented as fully approved or complete for an AdSense application.",
      },
    ]}
  />
);

export default AboutPage;
