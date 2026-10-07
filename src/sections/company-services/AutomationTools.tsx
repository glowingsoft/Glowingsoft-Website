import { motion } from 'framer-motion';

const toolGroups = [
  {
    label: 'Workflow Automation',
    tools: ['n8n', 'Zapier', 'Make (Integromat)', 'Microsoft Power Automate', 'Custom Webhooks & APIs'],
  },
  {
    label: 'AI & Language Models',
    tools: ['OpenAI GPT-4', 'Anthropic Claude', 'LangChain', 'Azure AI', 'Custom OCR Pipelines'],
  },
  {
    label: 'Business Systems We Connect',
    tools: ['Slack', 'Salesforce', 'Zendesk', 'Google Workspace', 'Airtable', 'Twilio', 'QuickBooks'],
  },
];

export default function AutomationTools() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center sm:mb-16">
          <h2 className="mb-6 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-3xl">
            Tools & Platforms We <span className="text-red-600">Automate With</span>
          </h2>
          <p className="text-md mx-auto max-w-6xl leading-relaxed text-gray-600 sm:text-lg">
            We don't lock you into one platform — we pick the right tool for the workflow, and integrate it into the systems you already run on.
          </p>
        </div>

        <div className="space-y-8">
          {toolGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{group.label}</p>
              <div className="flex flex-wrap gap-3">
                {group.tools.map((tool) => (
                  <span key={tool} className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700">
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
