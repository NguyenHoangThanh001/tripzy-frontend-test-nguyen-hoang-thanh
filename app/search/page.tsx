"use client";

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function SearchContent() {
  const searchParams = useSearchParams();
  
  const searchData = {
    from: searchParams.get('from') || '',
    to: searchParams.get('to') || '',
    departure: searchParams.get('departure') || '',
    return: searchParams.get('return') || '',
    passengers: searchParams.get('passengers') || '1',
    isRoundTrip: searchParams.get('roundTrip') === 'true'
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

      {/* Search Results */}
      <main className="px-6 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-800 text-base">From: {searchData.from || ''}</h3>
            </div>
            
            <div>
              <h3 className="text-gray-800 text-base">To: {searchData.to || ''}</h3>
            </div>
            
            <div>
              <h3 className="text-gray-800 text-base">Departure date: {searchData.departure || ''}</h3>
            </div>
            
            {searchData.isRoundTrip && (
              <div>
                <h3 className="text-gray-800 text-base">Return date: {searchData.return || ''}</h3>
              </div>
            )}
            
            <div>
              <h3 className="text-gray-800 text-base">No. of passenger: {searchData.passengers}</h3>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}