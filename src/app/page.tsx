import Image from "next/image";
import KeyConceptsSection from "./components/KeyConceptsSection";
import RenderingApproachesSection from "./components/RenderingApproachesSection";
import RenderingApproachesCompared from "./components/RenderingApproachesCompared";
// import { NextJsSection } from "./components/NextJsSection";
// import { NextJsFooter } from "./components/NextJsFooter";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 bg-gradient-to-br from-white to-blue-50 dark:from-[#18181b] dark:to-[#23272f]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-full max-w-3xl">
        {/* Key Concepts Section */}
        <KeyConceptsSection />

        {/* Rendering Approaches Section */}
        <RenderingApproachesSection />

        {/* Rendering Approaches Compared Section */}
        <RenderingApproachesCompared />

        {/* NextJs Section */}
        {/* <NextJsSection /> */}
      </main>

      {/* NextJs Footer */}
      {/* <NextJsFooter /> */}
    </div>
  );
}
