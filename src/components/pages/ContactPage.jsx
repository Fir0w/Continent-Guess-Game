import InfoPage from "./InfoPage";

const ContactPage = () => (
  <InfoPage
    eyebrow="Support"
    title="Contact"
    intro="Use this page to understand which information to provide when reporting an issue."
    sections={[
      {
        heading: "Contact availability",
        text: "No public contact email was provided for this deployment. Please add an owned, monitored support address before presenting this page as a production support channel.",
      },
      {
        heading: "What to include",
        text: "For a technical report, include the page URL, device and browser, time of occurrence, and steps that reproduced the issue. For content feedback, identify the prompt and explain which source or convention your concern relates to.",
      },
      {
        heading: "Privacy",
        text: "Do not submit passwords, payment information, or other sensitive data. Once a support channel is configured, its handling and retention practices should be explained here and in the Privacy Policy.",
      },
    ]}
  />
);

export default ContactPage;
