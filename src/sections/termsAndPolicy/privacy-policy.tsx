import LegalDocumentLayout, { type LegalSection } from './LegalDocumentLayout';

const privacySections: LegalSection[] = [
  {
    id: 'information-we-collect',
    title: 'Information we collect',
    content: (
      <>
        <p>
          We may collect information you provide when you contact us, ask about a project, apply
          for a role, or otherwise use our website. This can include:
        </p>
        <ul>
          <li>
            <strong>Contact and enquiry details:</strong> your name, email address, phone number,
            company information, and the details you choose to include in a message.
          </li>
          <li>
            <strong>Project and service information:</strong> details needed to understand and
            respond to your request or provide services under a separate agreement.
          </li>
          <li>
            <strong>Technical and usage information:</strong> device and browser details, IP
            address, pages visited, and basic diagnostic or security logs.
          </li>
          <li>
            <strong>Payment information:</strong> if a payment is arranged, relevant payment
            information may be handled by the payment provider or under a separate agreement.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use-information',
    title: 'How we use information',
    content: (
      <>
        <p>We may use information to:</p>
        <ul>
          <li>respond to enquiries and provide requested information or services;</li>
          <li>communicate about proposals, projects, support, or changes to our services;</li>
          <li>operate, protect, troubleshoot, and improve our website and services;</li>
          <li>understand website usage and measure performance where analytics are enabled; and</li>
          <li>meet legal obligations and protect our rights, users, and systems.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'cookies-and-tools',
    title: 'Cookies and third-party tools',
    content: (
      <p>
        The website may use cookies or similar technologies for analytics, security, spam
        prevention, and support features. Depending on the page and features enabled, these may
        include Google Analytics or Tag Manager, Google reCAPTCHA, and Tawk.to chat. These
        providers may process information under their own privacy notices and settings. You can
        manage cookies through your browser, although some website features may not work as
        intended if they are blocked.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'When information may be shared',
    content: (
      <>
        <p>We may share information when reasonably needed with:</p>
        <ul>
          <li>service providers supporting hosting, communications, analytics, security, or support;</li>
          <li>professional advisers or authorities where required by law or legal process; or</li>
          <li>parties needed to protect people, prevent fraud, or protect our legal rights.</li>
        </ul>
        <p>
          We aim to limit shared information to what is relevant to the specific purpose.
        </p>
      </>
    ),
  },
  {
    id: 'retention-security',
    title: 'Retention and security',
    content: (
      <p>
        We retain information for as long as needed for the purposes described in this policy,
        including service delivery, security, dispute resolution, and legal requirements. We use
        reasonable safeguards designed to protect information, but no online transmission or
        storage method can be guaranteed completely secure.
      </p>
    ),
  },
  {
    id: 'international-processing',
    title: 'International processing',
    content: (
      <p>
        Glowingsoft serves clients in Pakistan and the United States, and service providers may
        process information in other locations. Where required, we will apply appropriate
        safeguards for cross-border processing. The specific locations and safeguards should be
        confirmed against the providers and services used for your request.
      </p>
    ),
  },
  {
    id: 'choices-and-rights',
    title: 'Your choices and privacy rights',
    content: (
      <p>
        Depending on where you live, privacy laws may give you rights to request access to,
        correction of, deletion of, or limits on certain personal information. You can contact us
        at <a href="mailto:info@glowingsoft.com">info@glowingsoft.com</a> to ask a question or
        submit a request. We may need to verify your identity and will respond as required by
        applicable law.
      </p>
    ),
  },
  {
    id: 'children',
    title: "Children's information",
    content: (
      <p>
        This website is intended for businesses and adults and is not directed to children. Please
        do not submit a child's personal information through the website. If you believe a child
        has provided information to us, contact us so we can review the request.
      </p>
    ),
  },
  {
    id: 'policy-changes',
    title: 'Changes to this policy',
    content: (
      <p>
        We may revise this policy when our practices or legal requirements change. The latest
        version will be posted on this page with an updated date. Please review it periodically.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    content: (
      <p>
        For privacy questions or requests, email{' '}
        <a href="mailto:info@glowingsoft.com">info@glowingsoft.com</a>.
      </p>
    ),
  },
];

const PrivacyPolicyView = () => (
  <LegalDocumentLayout
    description="Learn what information Glowingsoft Technologies may collect, how it is used, and the choices available to you."
    relatedLabel="Read our Terms of Use"
    relatedPath="/terms"
    sections={privacySections}
    title="Privacy Policy"
    updatedAt="Last updated November 30, 2026"
  />
);

export default PrivacyPolicyView;
