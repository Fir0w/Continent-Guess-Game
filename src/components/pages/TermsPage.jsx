import InfoPage from "./InfoPage";

const TermsPage = () => (
  <InfoPage
    eyebrow="Site information"
    title="Terms of Use"
    intro="These terms describe the conditions for using the game and the limitations of the educational content provided."
    sections={[
      {
        heading: "Acceptable use",
        text: "Use the application lawfully and do not attempt to disrupt its operation, interfere with other users, or misuse its content.",
      },
      {
        heading: "Educational purpose",
        text: "The game is intended for general entertainment and learning. Geography classifications can vary by context, and content should not be treated as an authoritative geographic, legal, or official reference.",
      },
      {
        heading: "Availability and changes",
        text: "Features may be added, changed, or removed. Availability is not guaranteed, and the application may be unavailable temporarily for maintenance or technical reasons.",
      },
      {
        heading: "Third-party services",
        text: "The site may link to or integrate third-party services, including Google Analytics and advertising services. Those services are governed by their own terms and privacy practices.",
      },
      {
        heading: "Consent tooling",
        text: "A certified or Google-recognized consent management platform should be configured for regions where it is required. The site's basic preference control is not represented as a complete compliance solution.",
      },
      {
        heading: "Use at your discretion",
        text: "The application is provided without guarantees of uninterrupted operation or complete accuracy. Verify important geographic or legal information with current authoritative sources.",
      },
    ]}
  />
);

export default TermsPage;
