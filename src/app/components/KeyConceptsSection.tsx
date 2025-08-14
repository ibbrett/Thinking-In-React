import Link from "next/link";

const keyConcepts = [
  "Virtual DOM",
  "Reconciliation",
  "Caching",
  "Keys",
  "Rendering",
  "Hooks",
  "Props",
  "State",
  "Component Hierarchy",
  "Context API",
  "Effects",
  "Memoization",
  // Additional concepts
  "JSX",
  "Lifecycle Methods",
  "Controlled Components",
  "Uncontrolled Components",
  "Lifting State Up",
  "Error Boundaries",
  "Portals",
  "Suspense & Lazy Loading",
  "Fragments",
  "Forwarding Refs",
  "Custom Hooks",
  "Render Props",
  "Higher-Order Components (HOC)",
  "Strict Mode",
];

export default function KeyConceptsSection() {
  return (
    <section className="w-full flex flex-col items-center mb-8">
      <h2 className="text-3xl font-bold mb-6 text-blue-700 dark:text-blue-300 tracking-tight">
        Key Concepts
      </h2>
      <div className="flex flex-wrap gap-3 justify-center">
        {keyConcepts.map((concept) => {
          const slug = concept.toLowerCase().replace(/ /g, "-");
          return (
            <Link
              key={concept}
              href={`/concepts/${encodeURIComponent(slug)}`}
              className="px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-semibold shadow-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors cursor-pointer border border-blue-200 dark:border-blue-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {concept}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
