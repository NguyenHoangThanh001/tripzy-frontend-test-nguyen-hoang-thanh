"use client";

import { useState } from "react";
import Tabs from "@/components/tabs";
import BusForm from "@/components/BusForm";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("bus");

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-100">
      {/* Header */}
      <header className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-cyan-400 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">✱</span>
          </div>
          <h1 className="text-2xl font-bold text-cyan-500">Tripzy</h1>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Travel Smarter, Not Harder
          </h2>
          <p className="text-gray-600 text-lg">
            Make every trip effortless. Tripzy lets you book rides and plan journeys with ease
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-4xl">
          <Tabs onTabChange={handleTabChange} />
          
          {/* Conditional Content Based on Active Tab */}
          {activeTab === "bus" ? (
            <BusForm />
          ) : (
            <div className="flex items-center justify-center py-16">
              <p className="text-gray-500 text-lg">No data</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
