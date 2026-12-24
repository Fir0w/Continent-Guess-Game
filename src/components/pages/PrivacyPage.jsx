import InfoPage from "./InfoPage";

const PrivacyPage = () => (
  <InfoPage
    eyebrow="Your data"
    title="Privacy Policy"
    intro="This policy describes how Continent Guess Game handles information and explains the third-party services used by the site."
    sections={[
      {
        heading: "Information you provide",
        text: "The game does not require an account and does not ask you to submit personal details to play. If a contact method is provided in the future, information sent through that method may be used to respond and maintain records of support requests.",
      },
      {
        heading: "Google Analytics",
        text: "Google Analytics may use cookies or similar technologies to collect usage information such as pages viewed, approximate location, device information, session interactions, and referring pages. Google processes this information to help understand site performance and usage.",
      },
      {
        heading: "Advertising and cookies",
        text: "Google and other third-party vendors may use cookies or local identifiers to serve, personalize, or measure ads. Google may use DoubleClick cookies and other advertising identifiers. Depending on your location, consent or choice controls may be required before non-essential cookies or personalized advertising are activated.",
      },
      {
        heading: "Choices and opt-outs",
        text: "Where available, use the site's consent controls or your browser settings to manage cookies. You can review Google's ad settings and Google's Privacy & Terms for information about Google advertising data and available controls.",
      },
      {
        heading: "Retention and security",
        text: "Third-party providers process information under their own policies and retention practices. The site operator should review provider settings and applicable records to determine appropriate retention and security measures.",
      },
      {
        heading: "Policy updates",
        text: "This policy may be updated as features or providers change. Material changes should be posted here before or at the time they take effect.",
      },
    ]}
  />
);

export default PrivacyPage;
