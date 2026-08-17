import { useState } from "react";

import DestinationDetails from "./components/DestinationDetails";
import PreferenceForm, { type Preferences } from "./components/PreferenceForm";

import {
  exploreDestinations,
  getDestinationDetails,
  getDestinationsByActivity,
  getRecommendations,
} from "./services/destinationApi";

import type {
  Destination,
  DestinationDetails as DestinationDetailsType,
} from "./types/destination";
import TravelDiscoveryPage from "./components/travelDiscoveryPage";

type SearchResults = {
  recommendations: Destination[];
  activity: Destination[];
  explore: Destination[];
  preferences: Preferences;
};

function App() {
  const [results, setResults] = useState<SearchResults | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedDestination, setSelectedDestination] =
    useState<DestinationDetailsType | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(null);

  async function search(preferences: Preferences) {
    setIsLoading(true);
    setError(null);

    try {
      const [recommendations, activity, explore] = await Promise.all([
        getRecommendations(
          preferences.interest,
          preferences.budget
        ),
        getDestinationsByActivity(preferences.activity),
        exploreDestinations(
          preferences.activity,
          preferences.interest
        ),
      ]);

      setResults({
        recommendations,
        activity,
        explore,
        preferences,
      });
    } catch (searchError) {
      setResults(null);

      setError(
        searchError instanceof Error
          ? searchError.message
          : "Something went wrong while searching."
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function selectDestination(destination: Destination) {
    setIsDetailsOpen(true);
    setSelectedDestination(null);
    setDetailsError(null);
    setIsDetailsLoading(true);

    try {
      setSelectedDestination(
        await getDestinationDetails(destination.id)
      );
    } catch (detailsRequestError) {
      setDetailsError(
        detailsRequestError instanceof Error
          ? detailsRequestError.message
          : "Unable to load destination details."
      );
    } finally {
      setIsDetailsLoading(false);
    }
  }

  function closeDetails() {
    setIsDetailsOpen(false);
    setSelectedDestination(null);
    setDetailsError(null);
    setIsDetailsLoading(false);
  }

  return (
    <>
      <TravelDiscoveryPage
        results={results}
        isLoading={isLoading}
        error={error}
        onSearch={search}
        onSelectDestination={selectDestination}
      />

      <DestinationDetails
        destination={selectedDestination}
        isOpen={isDetailsOpen}
        isLoading={isDetailsLoading}
        error={detailsError}
        onClose={closeDetails}
      />
    </>
  );
}

export default App;