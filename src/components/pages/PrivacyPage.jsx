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
        text: "Google Analytics configuration or usage should be verified in the deployed account. Google Tag Manager may load tags, and configured tags may use cookies or identifiers to collect usage information. Until the active tags are confirmed, this policy should not be read as a claim that every listed measurement feature is enabled.",
      },
      {
        heading: "Advertising and cookies",
        text: "Google and other third-party vendors may use cookies or local identifiers to serve, personalize, or measure ads. Depending on the visitor's location, consent or choice controls may be required before non-essential cookies or personalized advertising are activated. A region-specific certified consent management platform should be used where required.",
      },
      {
        heading: "Choices and opt-outs",
        text: "Use the site's available cookie control and your browser settings to manage cookies. This simple control should not be represented as a certified CMP or as a substitute for regional consent requirements.",
      },
      {
        heading: "Hosting and infrastructure",
        text: "Cloudflare Pages and Cloudflare Web Analytics may process technical and usage information as part of hosting and analytics. Review the providers' current documentation and retention controls before publishing a final privacy disclosure.",
      },
      {
        heading: "Retention and security",
        text: "Third-party providers process information under their own policies and retention practices. The site operator should review provider settings and applicable records to determine appropriate retention and security measures.",
      },
      {
        heading: "Policy updates",
        text: "Effective date: 24 December 2026. This policy may be updated as features or providers change. Material changes should be posted here before or at the time they take effect.",
      },
    ]}
  />
);

export default PrivacyPage;
