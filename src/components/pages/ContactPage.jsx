import InfoPage from "./InfoPage";

const ContactPage = () => (
  <InfoPage
    eyebrow="Support"
    title="Contact"
    intro="Support and content-reporting information for Continent Guess Game."
    sections={[
      {
        heading: "Contact availability",
        text: "A monitored public contact address or support form has not yet been published for this deployment. Before submitting an application that requires operator contact details, add an owned address or form and keep it active.",
      },
      {
        heading: "What to include",
        text: "For a technical report, include the page URL, device and browser, time of occurrence, and steps that reproduced the issue. For content feedback, identify the prompt and explain which source or convention your concern relates to.",
      },
      {
        heading: "Privacy",
        text: "Do not send passwords, payment information, or other sensitive data through an unofficial or unverified channel. Once a support channel is configured, its handling and retention practices should be explained here and in the Privacy Policy.",
      },
    ]}
  />
);

export default ContactPage;
