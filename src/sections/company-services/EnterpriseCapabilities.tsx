import { motion } from 'framer-motion';

const capabilities = [
  {
    title: 'CRM Systems',
    description:
      'Custom CRM platforms that track leads, deals, and customer relationships exactly how your sales team actually works — not a generic template you have to bend your process around.',
  },
  {
    title: 'ERP Systems',
    description:
      'Resource planning systems that connect inventory, finance, procurement, and operations into a single source of truth — replacing the spreadsheet sprawl that breaks as you scale.',
  },
  {
    title: 'Admin Dashboards',
    description:
      'Internal control panels that give your operations team real-time visibility and control — user management, content moderation, transaction monitoring, and reporting in one place.',
  },
  {
    title: 'Customer Portals',
    description:
      'Self-service portals where your customers manage accounts, track orders, or access documents — reducing support tickets and improving the experience at the same time.',
  },
  {
    title: 'Workflow & Approval Systems',
    description:
      'Multi-step approval chains, task routing, and process automation that replace email threads and manual handoffs with an auditable, trackable system.',
  },
  {
    title: 'Inventory & Operations Management',
    description:
      'Real-time inventory tracking, order management, and operational systems that keep supply chain and fulfillment running without manual reconciliation.',
  },
  {
    title: 'Custom Internal Tools',
    description:
      "Anything that doesn't fit a category — the specific internal tool your team needs that off-the-shelf software doesn't offer, built around your actual workflow.",
  },
];

export default function EnterpriseCapabilities() {
  return (
    <section className="bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center sm:mb-16">
          <h2 className="mb-6 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-3xl">
            What We <span className="text-red-600">Build</span>
          </h2>
          <p className="text-md mx-auto max-w-6xl leading-relaxed text-gray-600 sm:text-lg">
            "Enterprise software" covers a lot of ground. Here's what we actually build, concretely.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h3 className="mb-2 text-xl font-bold text-gray-900">{cap.title}</h3>
              <p className="text-[15px] leading-7 text-gray-500">{cap.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
