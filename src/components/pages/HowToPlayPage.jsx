import InfoPage from "./InfoPage";

const HowToPlayPage = () => (
  <InfoPage
    eyebrow="Player guide"
    title="How to Play"
    intro="Learn the round structure and get the most from each geography session."
    sections={[
      {
        heading: "Start a round",
        text: "Open the game and review the country or region displayed. Choose one of the continent answers before moving to the next prompt.",
      },
      {
        heading: "Review your result",
        text: "At the end of the round, the game summarizes how many answers were correct. Replay to practice unfamiliar regions again.",
      },
      {
        heading: "Study strategically",
        text: "Keep a short list of regions you miss, group nearby countries, and compare their conventional continent classifications. This is more useful than repeatedly guessing without reviewing.",
      },
      {
        heading: "Account for naming differences",
        text: "Some geographic models combine or separate regions differently. The game uses its own simplified list for consistent play; a result should not be treated as the only possible classification.",
      },
    ]}
  />
);

export default HowToPlayPage;
