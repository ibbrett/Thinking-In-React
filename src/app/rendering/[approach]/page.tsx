import Link from "next/link";

const summaries: Record<string, { name: string; summary: string }> = {
  "client-side-rendering": {
    name: "Client-Side Rendering (CSR)",
    summary:
      "The browser downloads a minimal HTML shell and renders content on the client using JavaScript. Fast interactions, but slower initial load and SEO.",
  },
  "server-side-rendering": {
    name: "Server-Side Rendering (SSR)",
    summary:
      "HTML is generated on the server for each request, improving SEO and initial load time. React then hydrates the page on the client.",
  },
  "static-site-generation": {
    name: "Static Site Generation (SSG)",
    summary:
      "Pages are pre-rendered at build time to static HTML, resulting in fast load times and great SEO. Content is static until the next build.",
  },
  "incremental-static-regeneration": {
    name: "Incremental Static Regeneration (ISR)",
    summary:
      "Allows static pages to be updated after deployment without rebuilding the whole site. Combines benefits of SSG and dynamic content.",
  },
  "streaming-partial-hydration": {
    name: "Streaming/Partial Hydration",
    summary:
      "The server streams HTML in chunks and hydrates only parts of the UI as needed, improving performance for large apps.",
  },
  "progressive-hydration": {
    name: "Progressive Hydration",
    summary:
      "Hydrates the most important parts of the UI first, then progressively hydrates the rest, optimizing for user experience.",
  },
  "edge-rendering": {
    name: "Edge Rendering",
    summary:
      "Pages are rendered at the edge (close to the user) for ultra-fast response times and dynamic content.",
  },
};

export default function RenderingApproachPage({
  params,
}: {
  params: { approach: string };
}) {
  const { approach } = params;
  const data = summaries[approach];

  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] p-8 relative">
      <Link
        href="/"
        className="absolute left-4 top-4 flex items-center gap-2 text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-200 transition-colors group"
        aria-label="Back to home"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-7 h-7 drop-shadow group-hover:scale-110 group-active:scale-95 transition-transform"
        >
          <circle
            cx="12"
            cy="12"
            r="11"
            stroke="currentColor"
            strokeWidth="2"
            fill="#a78bfa"
            fillOpacity="0.15"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.5 12H8.5m0 0l3-3m-3 3l3 3"
          />
        </svg>
        <span className="font-semibold text-base hidden sm:inline">Back</span>
      </Link>
      <h1 className="text-4xl font-bold mb-4 text-green-700 dark:text-green-300 mt-8">
        {data?.name || "Rendering Approach"}
      </h1>
      <section className="w-full max-w-2xl bg-white/80 dark:bg-gray-900/60 rounded-xl shadow p-6 mb-6 border border-green-100 dark:border-green-800">
        <h2 className="text-2xl font-semibold mb-2 text-green-700 dark:text-green-300">
          Summary
        </h2>
        <p className="text-green-900 dark:text-green-100 text-lg">
          {data?.summary ||
            "No summary available for this rendering approach yet."}
        </p>
      </section>
    </main>
  );
}
