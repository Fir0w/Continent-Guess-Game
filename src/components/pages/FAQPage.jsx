import InfoPage from "./InfoPage";

const FAQPage = () => (
  <InfoPage
    eyebrow="Frequently asked"
    title="Common Questions"
    intro="Answers to practical questions about the game and its geographic content."
    sections={[
      {
        heading: "Do I need an account?",
        text: "No. The game is intended to be accessible directly in a compatible desktop or mobile browser.",
      },
      {
        heading: "Why might a country fit more than one answer?",
        text: "Geographic conventions differ. Institutions may group transcontinental or island regions differently based on cultural, political, or classroom frameworks.",
      },
      {
        heading: "Are the classifications an authoritative reference?",
        text: "No. The game is a simplified educational tool and should not replace atlases, school materials, legal references, or official geographic sources.",
      },
      {
        heading: "Can I use the game for studying?",
        text: "Yes. It can support informal recall practice. For formal study, compare prompts with a current atlas or approved classroom resource.",
      },
      {
        heading: "How can I report a concern?",
        text: "Use the Contact page for information about reporting content or technical concerns. A public support address must be added before contact requests can be routed reliably.",
      },
    ]}
  />
);

export default FAQPage;
