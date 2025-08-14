import Link from "next/link";

const renderingApproaches = [
  {
    name: "Client-Side Rendering (CSR)",
    slug: "client-side-rendering",
    description:
      "The browser downloads a minimal HTML shell and renders content on the client using JavaScript. Fast interactions, but slower initial load and SEO.",
  },
  {
    name: "Server-Side Rendering (SSR)",
    slug: "server-side-rendering",
    description:
      "HTML is generated on the server for each request, improving SEO and initial load time. React then hydrates the page on the client.",
  },
  {
    name: "Static Site Generation (SSG)",
    slug: "static-site-generation",
    description:
      "Pages are pre-rendered at build time to static HTML, resulting in fast load times and great SEO. Content is static until the next build.",
  },
  {
    name: "Incremental Static Regeneration (ISR)",
    slug: "incremental-static-regeneration",
    description:
      "Allows static pages to be updated after deployment without rebuilding the whole site. Combines benefits of SSG and dynamic content.",
  },
  {
    name: "Streaming/Partial Hydration",
    slug: "streaming-partial-hydration",
    description:
      "The server streams HTML in chunks and hydrates only parts of the UI as needed, improving performance for large apps.",
  },
  {
    name: "Progressive Hydration",
    slug: "progressive-hydration",
    description:
      "Hydrates the most important parts of the UI first, then progressively hydrates the rest, optimizing for user experience.",
  },
  {
    name: "Edge Rendering",
    slug: "edge-rendering",
    description:
      "Pages are rendered at the edge (close to the user) for ultra-fast response times and dynamic content.",
  },
];

export default function RenderingApproachesSection() {
  return (
    <section className="w-full flex flex-col items-center mb-8">
      <h2 className="text-2xl font-bold mb-6 text-green-700 dark:text-green-300 tracking-tight">
        Rendering Approaches
      </h2>
      <div className="flex flex-wrap gap-3 justify-center mb-4">
        {renderingApproaches.map((approach) => (
          <Link
            key={approach.slug}
            href={`/rendering/${approach.slug}`}
            className="px-4 py-2 rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 font-semibold shadow-sm hover:bg-green-200 dark:hover:bg-green-800 transition-colors border border-green-200 dark:border-green-800 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            {approach.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
