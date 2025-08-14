"use client";
import { useMemo } from "react";

const approaches = [
  {
    name: "Client-Side Rendering (CSR)",
    slug: "client-side-rendering",
    build: 1,
    server: 1,
    client: 9,
  },
  {
    name: "Server-Side Rendering (SSR)",
    slug: "server-side-rendering",
    build: 1,
    server: 8,
    client: 4,
  },
  {
    name: "Static Site Generation (SSG)",
    slug: "static-site-generation",
    build: 8,
    server: 1,
    client: 2,
  },
  {
    name: "Incremental Static Regeneration (ISR)",
    slug: "incremental-static-regeneration",
    build: 6,
    server: 4,
    client: 2,
  },
  {
    name: "Streaming/Partial Hydration",
    slug: "streaming-partial-hydration",
    build: 4,
    server: 6,
    client: 4,
  },
  {
    name: "Progressive Hydration",
    slug: "progressive-hydration",
    build: 4,
    server: 4,
    client: 6,
  },
  {
    name: "Edge Rendering",
    slug: "edge-rendering",
    build: 2,
    server: 9,
    client: 2,
  },
];

const STAGES = [
  { key: "build", label: "Build", color: "#6366f1" },
  { key: "server", label: "Server", color: "#10b981" },
  { key: "client", label: "Client", color: "#f59e42" },
];

export default function RenderingApproachesCompared() {
  const maxEffort = useMemo(() => 10, []);

  return (
    <section className="w-full flex flex-col items-center mb-8">
      <h2 className="text-2xl font-bold mb-6 text-pink-700 dark:text-pink-300 tracking-tight">
        Rendering Approaches Compared
      </h2>
      <div className="w-full max-w-4xl flex flex-col items-center">
        <div className="flex gap-8 items-end justify-center w-full">
          {approaches.map((approach) => {
            const barSegments = STAGES.map((stage) => {
              const value = approach[
                stage.key as keyof typeof approach
              ] as number;
              return {
                ...stage,
                value,
                height: (value / maxEffort) * 7.5, // total bar height ~7.5rem
              };
            });
            return (
              <div key={approach.slug} className="flex flex-col items-center">
                <div
                  className="flex flex-col-reverse justify-end items-center"
                  style={{ height: "7.5rem", width: "2.5rem" }}
                >
                  {barSegments.map((segment) => (
                    <div
                      key={segment.key}
                      style={{
                        height: `${segment.height}rem`,
                        width: "100%",
                        background: segment.color,
                        opacity: 0.85,
                        transition: "height 0.3s",
                        borderTopLeftRadius:
                          segment.key === "client" ? ".5rem" : 0,
                        borderTopRightRadius:
                          segment.key === "client" ? ".5rem" : 0,
                        borderBottomLeftRadius:
                          segment.key === "build" ? ".5rem" : 0,
                        borderBottomRightRadius:
                          segment.key === "build" ? ".5rem" : 0,
                      }}
                      title={`${segment.label}: Effort ${segment.value}`}
                    ></div>
                  ))}
                </div>
                <div className="mt-2 text-center text-xs font-semibold text-gray-800 dark:text-gray-100 w-28">
                  {approach.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-6 flex gap-6">
        {STAGES.map((stage) => (
          <div key={stage.key} className="flex items-center gap-2">
            <span
              className="inline-block w-4 h-4 rounded"
              style={{ background: stage.color, opacity: 0.85 }}
            ></span>
            <span className="text-xs text-gray-700 dark:text-gray-200">
              {stage.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
