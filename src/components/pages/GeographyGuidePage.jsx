import InfoPage from "./InfoPage";

const GeographyGuidePage = () => (
  <InfoPage
    eyebrow="Original learning guide"
    title="World Geography Basics"
    intro="A practical overview for using the game and reviewing the patterns that connect countries, regions, and continents."
    sections={[
      {
        heading: "Start with recognizable regions",
        text: "Group countries into familiar regions—Western Europe, East Africa, Southeast Asia, and the Caribbean—before memorizing a full country-to-continent list. Regional clusters make exceptions easier to investigate.",
      },
      {
        heading: "Use coastlines and borders",
        text: "When reviewing an unfamiliar country, note which oceans or seas touch it and which larger regions share borders. This is especially useful for landlocked countries and for places near conventional boundaries.",
      },
      {
        heading: "Separate continent from region",
        text: "Continent and region describe different kinds of groups. A country can belong to a continent while also being part of a regional organization or a cultural or economic region.",
      },
      {
        heading: "Check transcontinental cases",
        text: "Russia and Türkiye are commonly discussed across more than one continental or regional context. The answer used in a quiz may depend on the reference model rather than being universally unambiguous.",
      },
      {
        heading: "Review missed answers",
        text: "After a round, write down the missed country and the neighboring countries or physical features that could help recall it later. Repetition with explanation is more useful than repeated guessing.",
      },
      {
        heading: "Use current authoritative sources",
        text: "For formal research or teaching, compare material with a current atlas and recognized national or international geography references. Country names and territorial classifications can change.",
      },
    ]}
  />
);

export default GeographyGuidePage;
