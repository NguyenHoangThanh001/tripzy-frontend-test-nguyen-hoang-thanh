"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import locationData from '../data/location.json';

interface Location {
  short_code: string;
  english_name: string;
  code_state: string;
}

export default function BusForm() {
  const router = useRouter();
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [filteredFromLocations, setFilteredFromLocations] = useState<Location[]>([]);
  const [filteredToLocations, setFilteredToLocations] = useState<Location[]>([]);

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  // Handle clicking outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.dropdown-container')) {
        setShowFromDropdown(false);
        setShowToDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const locations: Location[] = locationData;

  // Filter locations based on search input
  const filterLocations = (searchTerm: string): Location[] => {
    if (!searchTerm) return locations;
    return locations.filter(location =>
      location.english_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.short_code.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  // Handle From location search
  const handleFromSearch = (value: string) => {
    setFromLocation(value);
    setFilteredFromLocations(filterLocations(value));
    setShowFromDropdown(value.length > 0);
  };

  // Handle To location search
  const handleToSearch = (value: string) => {
    setToLocation(value);
    setFilteredToLocations(filterLocations(value));
    setShowToDropdown(value.length > 0);
  };

  // Select location from dropdown
  const selectFromLocation = (location: Location) => {
    setFromLocation(location.english_name);
    setShowFromDropdown(false);
  };

  const selectToLocation = (location: Location) => {
    setToLocation(location.english_name);
    setShowToDropdown(false);
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!fromLocation.trim()) {
      alert('Vui lòng chọn điểm đi');
      return;
    }
    
    if (!toLocation.trim()) {
      alert('Vui lòng chọn điểm đến');
      return;
    }
    
    // Validate from and to are not the same
    if (fromLocation.trim().toLowerCase() === toLocation.trim().toLowerCase()) {
      alert('Điểm đi và điểm đến không thể giống nhau');
      return;
    }
    
    if (!departureDate) {
      alert('Vui lòng chọn ngày khởi hành');
      return;
    }
    
    if (isRoundTrip && !returnDate) {
      alert('Vui lòng chọn ngày về cho chuyến đi khứ hồi');
      return;
    }
    
    // Create search params
    const searchParams = new URLSearchParams({
      from: fromLocation,
      to: toLocation,
      departure: departureDate,
      return: returnDate,
      passengers: passengers.toString(),
      roundTrip: isRoundTrip.toString()
    });
    
    // Navigate to search page with parameters
    router.push(`/search?${searchParams.toString()}`);
  };

  return (
    <div className="w-full">      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Main row with all form fields */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-end">
          {/* From Location */}
          <div className="relative md:col-span-2 dropdown-container">
            <label className="block text-xs font-medium mb-2 text-gray-500 uppercase">FROM</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🚌</span>
              </div>
              <input
                type="text"
                value={fromLocation}
                onChange={(e) => handleFromSearch(e.target.value)}
                onFocus={() => setShowFromDropdown(true)}
                placeholder="Enter city, terminal"
                className="w-full border-0 border-b border-gray-300 pl-10 pr-3 py-2 bg-transparent focus:outline-none focus:border-cyan-500 text-sm"
                required
              />
              {showFromDropdown && filteredFromLocations.length > 0 && (
                <div className="absolute z-50 left-0 mt-1 w-64 bg-white border border-gray-200 rounded-md shadow-md max-h-56 overflow-y-auto custom-scrollbar text-sm">
                  {filteredFromLocations.map((location) => (
                    <div
                      key={location.short_code}
                      onClick={() => selectFromLocation(location)}
                      className="px-3 py-2 hover:bg-cyan-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-medium text-gray-800 text-sm">{location.short_code} - {location.english_name}</div>
                      <div className="text-xs text-gray-500">{location.code_state}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-1 flex justify-center items-end pb-2">
            <button
              type="button"
              onClick={() => {
                const temp = fromLocation;
                setFromLocation(toLocation);
                setToLocation(temp);
              }}
              className="p-2 text-cyan-500 hover:text-cyan-600 transition-colors"
            >
              ⇄
            </button>
          </div>

          {/* To Location */}
          <div className="relative md:col-span-2 dropdown-container">
            <label className="block text-xs font-medium mb-2 text-gray-500 uppercase">TO</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">📍</span>
              </div>
              <input
                type="text"
                value={toLocation}
                onChange={(e) => handleToSearch(e.target.value)}
                onFocus={() => setShowToDropdown(true)}
                placeholder="Enter city, terminal"
                className="w-full border-0 border-b border-gray-300 pl-10 pr-3 py-2 bg-transparent focus:outline-none focus:border-cyan-500 text-sm"
                required
              />
              {showToDropdown && filteredToLocations.length > 0 && (
                <div className="absolute z-50 left-0 mt-1 w-64 bg-white border border-gray-200 rounded-md shadow-md max-h-56 overflow-y-auto custom-scrollbar text-sm">
                  {filteredToLocations.map((location) => (
                    <div
                      key={location.short_code}
                      onClick={() => selectToLocation(location)}
                      className="px-3 py-2 hover:bg-cyan-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-medium text-gray-800 text-sm">{location.short_code} - {location.english_name}</div>
                      <div className="text-xs text-gray-500">{location.code_state}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Departure Date */}
          <div className="md:col-span-2">
            <label className="block text-xs font-medium mb-2 text-gray-500 uppercase">DEPARTURE DATE</label>
            <input
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              min={today}
              className="w-full border-0 border-b border-gray-300 py-2 bg-transparent focus:outline-none focus:border-cyan-500 text-sm"
              required
            />
          </div>

          {/* Round Trip Toggle & Return Date */}
          <div className="md:col-span-2">
            <label className="block text-xs font-medium mb-2 text-gray-500 uppercase">ROUND TRIP?</label>
            <div className="flex items-center gap-2 mb-1">
              <input
                type="checkbox"
                id="roundTrip"
                checked={isRoundTrip}
                onChange={(e) => {
                  setIsRoundTrip(e.target.checked);
                  // Clear return date when unchecking round trip
                  if (!e.target.checked) {
                    setReturnDate('');
                  }
                }}
                className="w-4 h-4 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500"
              />
              <span className="text-sm text-gray-600">Return ticket</span>
            </div>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              disabled={!isRoundTrip}
              min={isRoundTrip ? (departureDate || today) : today}
              className={`w-full border-0 border-b py-2 bg-transparent text-sm transition-colors ${
                isRoundTrip 
                  ? 'border-gray-300 focus:outline-none focus:border-cyan-500 text-gray-900' 
                  : 'border-gray-200 text-gray-400 cursor-not-allowed'
              }`}
              placeholder="dd/mm/yyyy"
            />
          </div>

          {/* Passengers */}
          <div className="md:col-span-2">
            <label className="block text-xs font-medium mb-2 text-gray-500 uppercase">NO. OF PASSENGER</label>
            <div className="relative">
              <select
                value={passengers}
                onChange={(e) => setPassengers(parseInt(e.target.value))}
                className="w-full border-0 border-b border-gray-300 py-2 bg-transparent focus:outline-none focus:border-cyan-500 appearance-none text-sm"
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-0 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Search Button - Moved to bottom and centered */}
        <div className="flex justify-center mt-6">
          <button
            type="submit"
            className="bg-cyan-400 hover:bg-cyan-500 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <span>🔍</span>
            SEARCH
          </button>
        </div>
      </form>
    </div>
  );
}