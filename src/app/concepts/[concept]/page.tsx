import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "React Concept",
  description: "Learn about this React concept in depth.",
};

export default function ConceptPage({
  params,
}: {
  params: { concept: string };
}) {
  const conceptName = decodeURIComponent(params.concept.replace(/-/g, " "));

  // Summaries for each concept
  const summaries: Record<string, string> = {
    "virtual-dom":
      "The Virtual DOM is a lightweight JavaScript representation of the real DOM. React uses it to efficiently update the UI by comparing changes and applying only the necessary updates, improving performance.",
    reconciliation:
      "Reconciliation is the process React uses to determine how the UI should change in response to new data or state. It compares the new Virtual DOM with the previous one and updates only the parts that have changed.",
    caching:
      "Caching in React refers to storing computed values or components to avoid unnecessary recalculations or re-renders, often using techniques like memoization or libraries like React Query.",
    keys: "Keys are unique identifiers for elements in a list. They help React identify which items have changed, been added, or removed, making list rendering more efficient.",
    rendering:
      "Rendering is the process of transforming React components into DOM nodes. React optimizes rendering to update only the necessary parts of the UI.",
    hooks:
      "Hooks are special functions in React that let you use state and other React features in functional components, such as useState, useEffect, and useContext.",
    props:
      "Props (properties) are inputs to React components that allow data to be passed from parent to child, enabling component reusability and dynamic content.",
    state:
      "State is a built-in object that stores property values that belong to a component. When state changes, the component re-renders to reflect those changes.",
    "component-hierarchy":
      "Component hierarchy refers to the structure and nesting of React components, forming a tree that represents the UI and how data flows between components.",
    "context-api":
      "The Context API allows you to share values like state or functions between components without passing props through every level of the component tree.",
    effects:
      "Effects in React (via useEffect) let you perform side effects in function components, such as data fetching, subscriptions, or manually changing the DOM.",
    memoization:
      "Memoization is an optimization technique to cache the result of expensive function calls and return the cached result when the same inputs occur again, often used in React with useMemo or React.memo.",
    // Newly added concepts
    jsx: "JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like code in your React components. It makes component structure more readable and expressive.",
    "lifecycle-methods":
      "Lifecycle methods are special methods in React class components that run at specific points in a component's life, such as mounting, updating, and unmounting. Examples include componentDidMount and componentWillUnmount.",
    "controlled-components":
      "Controlled components are form elements whose values are managed by React state, allowing you to control user input and handle form data programmatically.",
    "uncontrolled-components":
      "Uncontrolled components are form elements that store their own state internally. You access their values using refs instead of React state.",
    "lifting-state-up":
      "Lifting state up is the process of moving shared state to the closest common ancestor of components that need to access or modify it, enabling better data flow and synchronization.",
    "error-boundaries":
      "Error boundaries are React components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI instead of crashing the whole app.",
    portals:
      "Portals provide a way to render children into a DOM node that exists outside the DOM hierarchy of the parent component, useful for modals, tooltips, and overlays.",
    "suspense-&-lazy-loading":
      "Suspense and lazy loading allow you to load components or data only when needed, improving performance. React.lazy and Suspense help you code-split and show fallback UIs while loading.",
    fragments:
      "Fragments let you group multiple elements without adding extra nodes to the DOM, keeping your markup clean and efficient.",
    "forwarding-refs":
      "Forwarding refs is a technique for passing a ref through a component to one of its children, enabling parent components to directly access a child’s DOM node or React instance.",
    "custom-hooks":
      "Custom hooks are user-defined functions that let you extract and reuse stateful logic across multiple components, following the rules of React hooks.",
    "render-props":
      "Render props is a pattern for sharing code between React components using a prop whose value is a function, giving you more flexibility in rendering.",
    "higher-order-components-(hoc)":
      "A higher-order component (HOC) is a function that takes a component and returns a new component, allowing you to reuse component logic and add features.",
    "strict-mode":
      "Strict Mode is a tool for highlighting potential problems in a React application. It activates additional checks and warnings for its descendants, helping you write safer code.",
  };

  const slug = params.concept.toLowerCase();
  const summary =
    summaries[slug] || "No summary available for this concept yet.";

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
      <h1 className="text-4xl font-bold mb-4 text-blue-700 dark:text-blue-300 mt-8">
        {conceptName}
      </h1>
      <section className="w-full max-w-2xl bg-white/80 dark:bg-gray-900/60 rounded-xl shadow p-6 mb-6 border border-blue-100 dark:border-blue-800">
        <h2 className="text-2xl font-semibold mb-2 text-purple-700 dark:text-purple-300">
          Summary
        </h2>
        <p className="text-gray-700 dark:text-gray-200 text-lg">{summary}</p>
      </section>
      <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl text-center">
        This page will showcase interactive explanations, code samples, and best
        practices for <b>{conceptName}</b> in React.
      </p>
    </main>
  );
}
