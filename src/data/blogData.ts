import globalTalentImage from '../assets/images/common/gobalTalentAccess.webp';
import speedToStartImage from '../assets/images/common/SppedToStart.webp';
import riskFreeHiringImage from '../assets/images/common/RiskFreeHiring.webp';
import costComparisonImage from '../assets/images/common/teamPlanning.png';
import timezonesImage from '../assets/images/common/teamWork.png';
import complianceImage from '../assets/images/heroSection/main/services/consulting.webp';

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  date: string;
  readTime: string;
  content: {
    heading?: string;
    paragraphs: string[];
    list?: string[];
    link?: { label: string; to: string; external?: boolean };
  }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'global-talent-access',
    title: "What 'Global Talent Access' Actually Means: Who's On Your Team",
    excerpt: 'Hire from a worldwide pool of top developers.',
    image: globalTalentImage,
    alt: 'Global talent network visualization',
    date: '2026-08-10',
    readTime: '6 min read',
    content: [
      {
        paragraphs: [
          '"Global talent access" is an easy line to put on a website. It\'s a much harder thing to actually deliver — and it only matters to you if you know exactly who ends up on your project, not just where they\'re nominally based.',
          'Here is what that actually looks like when you work with Glowingsoft.',
        ],
      },
      {
        heading: 'How engineers get onto our bench',
        paragraphs: [
          'Every engineer goes through the same process before they touch a client project: a technical screening on their core stack, a review of real shipped work (not just a portfolio site), a live pairing session where we watch them actually solve a problem, and a communication check — because an engineer who can\'t clearly explain a tradeoff in a stand-up is a liability on a distributed team, no matter how strong their code is.',
          "We maintain this bench continuously, not just when a client asks. That's the actual reason we can move fast when a new project starts — the vetting already happened.",
        ],
      },
      {
        heading: "What team you're actually getting",
        paragraphs: [
          "A 'global talent' pitch can mean a single generalist. Ours means a team composition matched to the project: typically a senior engineer who owns architecture and code quality, one or two mid-level engineers who ship features, and a specialist brought in when the project needs something specific — a payment integration, a compliance-heavy workflow, a performance rewrite.",
          'Our core engineering team is based out of our Lahore hub, with specialists sourced globally when a project needs a specific skill our core team doesn\'t carry — rather than a scattered "wherever we can find someone cheap" model.',
        ],
        list: [
          '230+ projects delivered across mobile, web, and AI products',
          '115+ engineers, designers, and QA professionals on the bench',
          'Clients across 9+ countries, from FinTech startups to established enterprises',
        ],
      },
      {
        heading: 'Why this matters more than the marketing line',
        paragraphs: [
          'When you\'re trusting a team with production code — especially in FinTech or other regulated spaces — "global talent" should mean "we already know exactly who is capable of this," not "we\'ll figure out who to hire once you sign."',
          "If you want to see the actual people and process before committing to anything, that's a conversation we're happy to have.",
        ],
      },
    ],
  },
  {
    slug: 'speed-to-start',
    title: 'How We Staff a Dedicated Engineering Team in 5-7 Days',
    excerpt: 'Get matched and onboard talent in 5–7 days.',
    image: speedToStartImage,
    alt: 'Developer working efficiently',
    date: '2026-08-12',
    readTime: '5 min read',
    content: [
      {
        paragraphs: [
          '"5-7 days" sounds like a marketing line until you see the actual schedule behind it. Here is what those days really look like, from your first call to your first stand-up.',
        ],
      },
      {
        heading: 'The day-by-day breakdown',
        paragraphs: [
          "This is only possible because we maintain a bench of pre-vetted engineers across common stacks — React, Node.js, React Native, Laravel, and more — rather than starting to recruit cold once you sign. Here's the actual sequence:",
        ],
        list: [
          'Day 1 — Discovery call: we map your tech stack, project scope, and the team shape you actually need (not a generic headcount).',
          'Day 2-3 — Shortlist: we pull matching engineers from our existing bench, or open targeted sourcing if the project needs a specific niche skill.',
          "Day 4-5 — Technical interviews: your team interviews the shortlist directly. You approve who joins, not us.",
          'Day 6 — Contracts, NDAs, and access provisioning, so day one is spent working, not setting up accounts.',
          'Day 7 — Kickoff and first stand-up.',
        ],
      },
      {
        heading: "Doesn't speed hurt quality?",
        paragraphs: [
          "That's the right question to ask, and the honest answer is: it would, if the vetting happened during those 7 days. It doesn't. The screening, portfolio review, and technical bar are applied continuously to everyone on our bench, long before your project exists. What happens in that week is matching and your team's own approval — not a rushed hiring process.",
          "If your timeline is tighter than 5-7 days, tell us on the discovery call. We'd rather be upfront about what's realistic than promise something we can't back up.",
        ],
      },
    ],
  },
  {
    slug: 'risk-free-hiring',
    title: "What 'Risk-Free Hiring' Actually Means: How Our Trial Period Works",
    excerpt: 'Approve candidates before committing.',
    image: riskFreeHiringImage,
    alt: 'Team collaboration and hiring',
    date: '2026-08-14',
    readTime: '5 min read',
    content: [
      {
        paragraphs: [
          "Nobody wants to sign a long engagement before knowing if the fit is actually right. That hesitation is fair — it's exactly why we structure hiring the way we do.",
        ],
      },
      {
        heading: 'You approve people, not resumes',
        paragraphs: [
          'We don\'t just hand you a CV and ask you to trust our judgment. Every candidate we shortlist for your project is interviewed directly by your team before they\'re assigned. If nobody on the shortlist is right, we go back to the bench — you\'re never pressured to accept a "close enough" match.',
        ],
      },
      {
        heading: 'The trial period, concretely',
        paragraphs: [
          "For new engagements, we typically start with a short paid trial sprint before either side commits to a longer-term arrangement. You see real work — real commits, real code review, real communication — before deciding whether to scale the engagement up.",
          "If it's not the right fit during that window, we replace the engineer at no additional cost to you. That's the actual mechanism behind 'risk-free' — not a slogan, a specific commitment.",
        ],
      },
      {
        heading: 'No long lock-in',
        paragraphs: [
          'Engagements run month-to-month by default, and you can scale the team up or down as your roadmap changes — no severance costs, no notice-period penalties for either side.',
        ],
      },
      {
        heading: 'What about IP and security?',
        paragraphs: [
          "Every engagement starts with an NDA, and access to your codebase and systems is provisioned on a role-based basis — engineers only get access to what their work actually requires. For clients in FinTech or other regulated spaces, we scope access and audit logging to match your compliance requirements from day one, not as an afterthought.",
        ],
      },
    ],
  },
  {
    slug: 'in-house-vs-remote-team-cost-comparison',
    title: 'In-House vs. Remote Dev Team: The Real Cost of Building a 6-Month MVP',
    excerpt: "The hourly rate isn't the real comparison — here's what a 6-month MVP actually costs each way.",
    image: costComparisonImage,
    alt: 'Team planning and budgeting session',
    date: '2026-08-16',
    readTime: '7 min read',
    content: [
      {
        paragraphs: [
          "Comparing an in-house hire's salary to a remote team's hourly rate is the wrong comparison — it leaves out most of what actually determines the cost of building a 6-month MVP. Here's a fuller picture, using illustrative figures for a typical 3-engineer MVP team.",
        ],
      },
      {
        heading: 'The costs that hide in "in-house"',
        paragraphs: ['Beyond salary, a fully in-house team for a 6-month build typically carries:'],
        list: [
          'Recruiting: agency fees or weeks of internal recruiter time per hire, before anyone starts',
          'Ramp-up: 4-8 weeks of reduced productivity while a new hire learns your codebase and domain',
          'Overhead: payroll tax, benefits, equipment, and office costs on top of base salary — commonly adding 25-40% to headcount cost',
          'Downside risk: if the MVP direction changes or the project ends, severance and notice periods apply',
        ],
      },
      {
        heading: 'What changes with a dedicated remote team',
        paragraphs: [
          'A dedicated remote team removes the recruiting cost and most of the ramp-up time — engineers arrive already vetted on the relevant stack, and typically reach full productivity within the first 1-2 weeks rather than 1-2 months.',
          'Because engagements scale month-to-month, there\'s no severance cost if the MVP validates (and you want to scale the team) or doesn\'t (and you want to wind down). You\'re paying for the 6 months you actually need, not carrying headcount past the point it makes sense.',
        ],
      },
      {
        heading: 'Where the real savings are — and aren\'t',
        paragraphs: [
          "The honest version of this comparison isn't just 'remote is cheaper per hour.' It's that the total cost of getting to a working MVP — recruiting, ramp-up, overhead, and the flexibility to scale down without penalty — is usually lower with a dedicated remote team than a from-scratch in-house build, particularly for a defined 6-month scope rather than a permanent hire you're making anyway for the long term.",
          "If you want an estimate specific to your MVP scope rather than a general comparison, that's a conversation worth having before you commit to either path.",
        ],
      },
    ],
  },
  {
    slug: 'fintech-compliance-remote-teams',
    title: 'Why FinTech Startups Trust Remote Teams With Compliance-Critical Builds',
    excerpt: 'Handing your banking app to an outside team feels risky. Here\'s how we handle security and compliance so it isn\'t.',
    image: complianceImage,
    alt: 'Financial technology and compliance',
    date: '2026-08-18',
    readTime: '6 min read',
    content: [
      {
        paragraphs: [
          "Handing a banking app, payment platform, or lending product to an outside team feels risky in a way that a generic marketing site doesn't. That caution is correct — this is exactly where a bad vendor decision has real consequences. Here's what we actually do about it.",
        ],
      },
      {
        heading: 'Access is scoped, not shared',
        paragraphs: [
          'Engineers on financial and compliance-sensitive projects get role-based access to only the systems their work requires — not broad admin access "to make things easier." Every engagement starts with an NDA, and access is logged and auditable, not informal.',
        ],
      },
      {
        heading: 'Engineering discipline built for regulated products',
        paragraphs: [
          'We treat security review, code review, and QA as mandatory steps for financial products, not optional ones that get skipped under deadline pressure. Transaction flows, authentication, and payment logic get the rigorous testing that regulated industries require — because a missed bug in a payment flow is a very different kind of incident than a missed bug in a marketing site.',
          'Our review process is informed by recognized industry standards rather than internal judgment calls alone — the OWASP Application Security Verification Standard is our usual reference point for what "secure by default" actually means in practice.',
        ],
        link: { label: 'OWASP Application Security Verification Standard', to: 'https://owasp.org/www-project-application-security-verification-standard/', external: true },
      },
      {
        heading: 'We\'ve already done this — not in theory',
        paragraphs: [
          "This isn't a theoretical capability. T-PLUS, SomBank's mobile banking app, was designed and built by our team from research through a fully shipped fintech product handling real accounts and real transactions.",
        ],
      },
      {
        paragraphs: ['If you want to see the details, the full case study is here:'],
        link: { label: 'T-PLUS / SomBank Case Study', to: '/case-studies/sombank-tplus-mobile-application' },
      },
    ],
  },
  {
    slug: 'working-across-time-zones',
    title: 'What It\'s Actually Like Working With a Remote Team Across Time Zones',
    excerpt: 'The most common objection to remote teams, addressed directly — overlap hours, async work, and how communication actually happens.',
    image: timezonesImage,
    alt: 'Remote team collaborating across time zones',
    date: '2026-08-20',
    readTime: '5 min read',
    content: [
      {
        paragraphs: [
          'Time zones are the objection that comes up in almost every first conversation about hiring a remote team. It\'s a fair concern — so here\'s exactly how it works day to day, instead of a vague reassurance that "it\'s fine."',
        ],
      },
      {
        heading: 'Overlap hours are planned, not accidental',
        paragraphs: [
          'For clients in North America and Europe, we structure working hours to guarantee a real overlap window — typically several hours of live collaboration each day — rather than leaving it to chance. Stand-ups, planning, and pairing sessions happen inside that window, live, with your team.',
        ],
      },
      {
        heading: 'What happens outside the overlap window',
        paragraphs: [
          'Outside live hours, work continues asynchronously: written updates, recorded demos of finished work, and documented decisions in shared tools (we typically work in Slack, Jira/Linear, and whatever project management tool your team already uses) so nothing depends on someone being awake to explain it verbally.',
          'This cuts both ways as an advantage, not just a constraint: work often continues on your project while your own team is offline, which can shorten calendar time to a milestone compared to a same-timezone team working the same number of hours.',
        ],
      },
      {
        heading: 'The communication habits that make it work',
        paragraphs: [
          'The teams that struggle with distributed work usually fail at documentation, not time zones. We run daily written stand-up updates, weekly demos of shippable progress, and keep decisions written down in the project tracker — so a question at 9am your time doesn\'t require waiting until tomorrow for an answer that was already given in writing.',
        ],
      },
    ],
  },
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => blogPosts.find((post) => post.slug === slug);
