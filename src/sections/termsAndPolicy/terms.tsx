import { Link } from 'react-router-dom';
import LegalDocumentLayout, { type LegalSection } from './LegalDocumentLayout';

const termsSections: LegalSection[] = [
  {
    id: 'scope',
    title: 'About these terms',
    content: (
      <p>
        These terms govern your access to and use of the Glowingsoft Technologies website. They
        cover the website itself, not the delivery of a software project or other professional
        services. A project proposal or signed agreement may set separate terms for that work.
      </p>
    ),
  },
  {
    id: 'website-use',
    title: 'Using this website',
    content: (
      <>
        <p>
          You may use this website for lawful purposes and in a way that does not disrupt it or
          prevent others from using it. You agree not to:
        </p>
        <ul>
          <li>access the website or its systems without authorization;</li>
          <li>introduce malicious code, interfere with security, or disrupt the service;</li>
          <li>misrepresent your identity or use the website to violate another person&apos;s rights.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'service-enquiries',
    title: 'Service enquiries and project agreements',
    content: (
      <p>
        Sending an enquiry through this website does not, by itself, create a client relationship
        or require either party to start a project. Project scope, fees, delivery, ownership,
        confidentiality, data handling, warranties, and other service terms should be set out in a
        separate written agreement signed by the relevant parties.
      </p>
    ),
  },
  {
    id: 'submissions',
    title: 'Information you submit',
    content: (
      <p>
        When you submit information, you confirm that you are permitted to share it and that it is
        accurate to the best of your knowledge. Please do not send passwords, payment-card details,
        confidential material, or sensitive personal information through a general contact form
        unless Glowingsoft has arranged a suitable secure channel with you. Information submitted
        through the website is handled as described in our{' '}
        <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: 'intellectual-property',
    title: 'Website content and intellectual property',
    content: (
      <p>
        Unless stated otherwise, the website and its content, including text, designs, graphics,
        and branding, belong to Glowingsoft Technologies or its licensors. You may view and use
        the content to learn about our services. Other copying, commercial reuse, or distribution
        requires prior permission, except where applicable law permits it.
      </p>
    ),
  },
  {
    id: 'third-party',
    title: 'Third-party websites and services',
    content: (
      <p>
        This website may link to third-party websites or services. Those services are operated
        independently and may have their own terms and privacy practices. A link does not mean
        Glowingsoft endorses or controls the third party, and you should review its terms before
        using it.
      </p>
    ),
  },
  {
    id: 'availability',
    title: 'Availability and disclaimers',
    content: (
      <p>
        We aim to keep website information useful and available, but content may change and access
        may occasionally be interrupted. To the extent permitted by applicable law, the website is
        provided on an &quot;as available&quot; basis. Nothing in these terms excludes a warranty or
        right that cannot lawfully be excluded.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    content: (
      <p>
        To the extent permitted by applicable law, Glowingsoft Technologies is not responsible
        for indirect or consequential loss arising solely from your use of this informational
        website. This section does not limit liability that cannot be limited by law, and it does
        not replace the liability terms in a separate signed service agreement.
      </p>
    ),
  },
  {
    id: 'governing-law',
    title: 'Governing law and disputes',
    content: (
      <p>
        Governing law and dispute resolution for a project will be specified in the relevant
        signed service agreement. Any rights that cannot be limited under applicable law remain
        unaffected.
      </p>
    ),
  },
  {
    id: 'changes-contact',
    title: 'Changes and contact',
    content: (
      <>
        <p>
          We may update these website terms from time to time. The updated version will be posted
          on this page with a revised date. Continued use after an update means you have had the
          opportunity to review the revised terms.
        </p>
        <p>
          For questions about these terms, email{' '}
          <a href="mailto:info@glowingsoft.com">info@glowingsoft.com</a>.
        </p>
      </>
    ),
  },
];

const TermsView = () => (
  <LegalDocumentLayout
    description="Read the terms that apply when you visit and use the Glowingsoft Technologies website."
    relatedLabel="Read our Privacy Policy"
    relatedPath="/privacy-policy"
    sections={termsSections}
    title="Terms of Use"
    updatedAt="Last updated November 30, 2026"
  />
);

export default TermsView;
