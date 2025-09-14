import React, { useState, useEffect } from "react";
import { Layout } from "./Components/Layout.jsx";
import { RestaurantList } from "./Components/RestaurantList.jsx";
import { AnalyticsFiltersComponent } from "./Components/AnalyticsFilter.jsx";
import { TrendsChart } from "./Components/TrendsChart.jsx";
import { TopRestaurants } from "./Components/TopRestaurants.jsx";
import { ApiService } from "./services/api.js";
import './App.css'

function App() {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [trends, setTrends] = useState([]);
  const [topRestaurants, setTopRestaurants] = useState([]);
  const [loading, setLoading] = useState({ trends: false, topRestaurants: false });

  const [filters, setFilters] = useState(() => {
    // Set date range to match the data (June 22-28, 2025)
    const startDate = new Date("2025-06-22");
    const endDate = new Date("2025-06-28");

    return {
      dateRange: {
        start: startDate.toISOString().split("T")[0],
        end: endDate.toISOString().split("T")[0],
      },
    };
  });

  useEffect(() => {
    loadTopRestaurants();
  }, [filters]);

  useEffect(() => {
    if (selectedRestaurant) {
      loadTrends();
    }
  }, [selectedRestaurant, filters]);

  const loadTrends = async () => {
    if (!selectedRestaurant) return;

    setLoading((prev) => ({ ...prev, trends: true }));
    try {
      const data = await ApiService.getOrderTrends(selectedRestaurant.id, filters);
      setTrends(data);
    } catch (error) {
      console.error("Error loading trends:", error);
    } finally {
      setLoading((prev) => ({ ...prev, trends: false }));
    }
  };

  const loadTopRestaurants = async () => {
    setLoading((prev) => ({ ...prev, topRestaurants: true }));
    try {
      const data = await ApiService.getTopRestaurants(filters);
      setTopRestaurants(data);
    } catch (error) {
      console.error("Error loading top restaurants:", error);
    } finally {
      setLoading((prev) => ({ ...prev, topRestaurants: false }));
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <RestaurantList
              onSelectRestaurant={setSelectedRestaurant}
              selectedRestaurant={selectedRestaurant}
            />
          </div>

          <div className="lg:col-span-2">
            <TopRestaurants
              topRestaurants={topRestaurants}
              loading={loading.topRestaurants}
            />
          </div>
        </div>

        <AnalyticsFiltersComponent filters={filters} onFiltersChange={setFilters} />

        {selectedRestaurant && (
          <div>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900">
                Analytics for {selectedRestaurant.name}
              </h2>
              <p className="text-gray-600">
                {selectedRestaurant.cuisine} • {selectedRestaurant.location}
              </p>
            </div>

            <TrendsChart trends={trends} loading={loading.trends} />
          </div>
        )}

        {!selectedRestaurant && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 
                    002 2h2a2 2 0 002-2zm0 0V9a2 2 0 
                    012-2h2a2 2 0 012 2v10m-6 0a2 2 
                    0 002 2h2a2 2 0 002-2m0 0V5a2 2 
                    0 012-2h2a2 2 0 012 2v14a2 2 
                    0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Select a Restaurant
              </h3>
              <p className="text-gray-600">
                Choose a restaurant from the list to view detailed analytics
                including daily order trends, revenue patterns, and peak hours.
              </p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default App;
