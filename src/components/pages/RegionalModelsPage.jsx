import InfoPage from "./InfoPage";

const RegionalModelsPage = () => (
  <InfoPage
    eyebrow="Geography context"
    title="Regional Models"
    intro="No single regional framework fits every purpose; context matters when maps are used for education or travel."
    sections={[
      {
        heading: "Geographic models",
        text: "Physical geography may emphasize landmasses, oceans, tectonic features, and climate. These models can produce different boundaries than cultural or political frameworks.",
      },
      {
        heading: "Political models",
        text: "Political and statistical frameworks group countries for administration or reporting. Their boundaries may reflect organizations and agreements rather than physical geography.",
      },
      {
        heading: "Cultural models",
        text: "Language, history, and cultural exchange can form useful regional groups. Such groups often overlap and should not be treated as fixed continental boundaries.",
      },
      {
        heading: "Classroom conventions",
        text: "Textbooks may use five, six, or seven-continent schemes and may combine or separate regions. The convention should be stated when comparing quiz results or map exercises.",
      },
      {
        heading: "Island and transcontinental cases",
        text: "Some island states and transcontinental countries require explicit rules. Check whether a reference assigns them by physical location, political membership, or a mixture of both.",
      },
      {
        heading: "Applying this to the game",
        text: "Continent Guess Game uses a simplified list for consistent play. The game is suitable for casual recall practice, not as the only authority for disputed or context-dependent classifications.",
      },
    ]}
  />
);

export default RegionalModelsPage;
