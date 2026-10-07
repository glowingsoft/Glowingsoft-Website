import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Trigger',
    description:
      'A new email, uploaded document, form submission, webhook, or scheduled event kicks off the workflow — no manual step required to get started.',
  },
  {
    number: '02',
    title: 'AI Processing',
    description:
      'AI extracts data, classifies content, and makes a first-pass decision — using LLMs like GPT-4, OCR pipelines, or models trained on your own data.',
  },
  {
    number: '03',
    title: 'Action',
    description:
      'The system updates your CRM or ERP, sends notifications, files documents, or routes the case to the right team — automatically, in your existing tools.',
  },
  {
    number: '04',
    title: 'Human Review',
    description:
      'High-stakes or low-confidence cases are flagged for human approval, so your team stays in control of the decisions that actually need judgment.',
  },
];

export default function AutomationFlow() {
  return (
    <section className="bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center sm:mb-16">
          <h2 className="mb-6 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-3xl">
            How the <span className="text-red-600">Automation</span> Works
          </h2>
          <p className="text-md mx-auto max-w-6xl leading-relaxed text-gray-600 sm:text-lg">
            A typical AI automation workflow we build — from trigger to action, with human review built in where it matters.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-4">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <p className="mb-3 font-righteous text-3xl text-primary">{step.number}</p>
              <h3 className="mb-2 text-xl font-bold text-gray-900">{step.title}</h3>
              <p className="text-[15px] leading-7 text-gray-500">{step.description}</p>

              {idx < steps.length - 1 && (
                <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 md:block">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="text-gray-300">
                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 12h16m-7-7l7 7l-7 7" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
