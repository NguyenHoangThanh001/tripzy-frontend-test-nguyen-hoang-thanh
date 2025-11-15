"use client";
import { useState } from "react";

interface TabsProps {
  onTabChange?: (tab: string) => void;
}

export default function Tabs({ onTabChange }: TabsProps) {
  const [tab, setTab] = useState("bus");

  const handleTabChange = (newTab: string) => {
    setTab(newTab);
    if (onTabChange) {
      onTabChange(newTab);
    }
  };

  const tabs = [
    { key: "bus", label: "Bus & Shuttle", icon: "🚌" },
    { key: "hotel", label: "Hotel & Accommodation", icon: "🏨" },
    { key: "flight", label: "Flight", icon: "✈️" }
  ];

  return (
    <div className="flex gap-1 mb-8 bg-gray-100 p-1 rounded-lg">
      {tabs.map(t => (
        <button
          key={t.key}
          onClick={() => handleTabChange(t.key)}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all flex-1 justify-center ${
            tab === t.key 
              ? "bg-white shadow-sm text-gray-800 border-2 border-gray-200" 
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          <span>{t.icon}</span>
          {t.label}
        </button>
      ))}
    </div>
  );
}