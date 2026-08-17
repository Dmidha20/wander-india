import DestinationSection from "./DestinationSection";
import ExploreIntro from "./ExploreIntro";
import Navbar from "./Navbar";
import PreferenceForm, { type Preferences } from "./PreferenceForm";

import type { Destination } from "../types/destination";

type SearchResults = {
  recommendations: Destination[];
  activity: Destination[];
  explore: Destination[];
  preferences: Preferences;
};

type TravelDiscoveryPageProps = {
  results: SearchResults | null;
  isLoading: boolean;
  error: string | null;
  onSearch: (preferences: Preferences) => void;
  onSelectDestination: (destination: Destination) => void;
};

function TravelDiscoveryPage({
  results,
  isLoading,
  error,
  onSearch,
  onSelectDestination,
}: TravelDiscoveryPageProps) {
  return (
    <main className="min-h-screen bg-[#f8f3eb] text-[#26352e]">
      {/* =========================================================
          HERO
      ========================================================== */}
      <header className="relative min-h-[720px] overflow-hidden text-white sm:min-h-[760px]">
        {/* Background video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/wander-india-hero.mp4" type="video/mp4" />
        </video>

        {/* Overall overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Darker left side for readable text */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

        {/* Slight bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/30 to-transparent" />

        {/* HERO CONTENT */}
        <div className="relative mx-auto flex min-h-[720px] max-w-7xl flex-col px-6 py-6 sm:min-h-[760px] sm:px-8 sm:py-7">
          {/* NAVBAR */}
          <Navbar />

          {/* HERO TEXT */}
          <div className="flex flex-1 items-center">
            <div className="max-w-3xl pb-28 pt-16 sm:pb-32 sm:pt-20">
              {/* Eyebrow */}
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-orange-300 sm:text-sm">
                <span className="h-px w-8 bg-orange-400" />
                Your journey, your way
              </p>

              {/* Heading */}
              <h1 className="text-6xl font-semibold leading-[0.9] tracking-[-0.045em] sm:text-7xl lg:text-8xl">
                Discover India.
                <span className="mt-3 block text-orange-400">Your way.</span>
              </h1>

              {/* Description */}
              <p className="mt-7 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                Tell us what you're looking for and discover places across India
                that match your budget, interests and the experiences you want.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================
          TRIP PLANNER
      ========================================================== */}
      <section
        id="plan"
        className="relative z-20 mx-auto -mt-14 px-6 sm:-mt-16 sm:px-8"
      >
        <PreferenceForm onSubmit={onSearch} isLoading={isLoading} />
      </section>

      {/* =========================================================
          MAIN CONTENT
      ========================================================== */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        {/* ERROR */}
        {error && (
          <div className="mb-10 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
            <strong>Could not complete your search.</strong> {error}
          </div>
        )}

        {/* LOADING */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="mb-5 grid size-12 place-items-center rounded-full bg-orange-100 text-orange-600">
              <span className="animate-pulse text-xl">✦</span>
            </div>

            <p className="text-xl font-semibold text-[#26352e]">
              Finding places that match you...
            </p>

            <p className="mt-2 text-sm text-[#737a73]">
              Exploring destinations based on your preferences.
            </p>
          </div>
        )}

        {/* =======================================================
            BEFORE SEARCH
        ======================================================== */}
        {!results && !isLoading && !error && <ExploreIntro />}

        {/* =======================================================
            SEARCH RESULTS
        ======================================================== */}
        {results && !isLoading && (
          <div className="space-y-16">
            {/* Main exploration result */}
            <DestinationSection
              featured
              title={`${results.preferences.activity} + ${results.preferences.interest}`}
              description="Destinations that connect your interests with the experience you want."
              destinations={results.explore}
              onSelect={onSelectDestination}
              tags={[
                results.preferences.activity,
                results.preferences.interest,
              ]}
            />

            {/* Secondary results */}
            <div className="grid gap-12 lg:grid-cols-2">
              <DestinationSection
                title="Within your budget"
                description="Destinations that match your interest and budget."
                destinations={results.recommendations}
                onSelect={onSelectDestination}
                tags={[results.preferences.interest]}
              />

              <DestinationSection
                title="For your activity"
                description="Places made for the experience you're looking for."
                destinations={results.activity}
                onSelect={onSelectDestination}
                tags={[results.preferences.activity]}
              />
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default TravelDiscoveryPage;
