import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

interface SearchBarProps {
  onSearch: (filters: any) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [searchData, setSearchData] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center bg-white border border-gray-300 rounded-full shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex-1 flex items-center">
        {/* Where */}
        <div className="flex-1 px-6 py-3 border-r border-gray-200">
          <label className="block text-xs font-medium text-gray-700 mb-1">Where</label>
          <div className="flex items-center">
            <MapPin className="w-4 h-4 text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search destinations"
              value={searchData.location}
              onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
              className="w-full text-sm text-gray-900 placeholder-gray-500 border-none focus:outline-none"
            />
          </div>
        </div>

        {/* Check in */}
        <div className="px-6 py-3 border-r border-gray-200">
          <label className="block text-xs font-medium text-gray-700 mb-1">Check in</label>
          <div className="flex items-center">
            <Calendar className="w-4 h-4 text-gray-400 mr-2" />
            <input
              type="date"
              value={searchData.checkIn}
              onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
              className="text-sm text-gray-900 border-none focus:outline-none"
            />
          </div>
        </div>

        {/* Check out */}
        <div className="px-6 py-3 border-r border-gray-200">
          <label className="block text-xs font-medium text-gray-700 mb-1">Check out</label>
          <div className="flex items-center">
            <Calendar className="w-4 h-4 text-gray-400 mr-2" />
            <input
              type="date"
              value={searchData.checkOut}
              onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
              className="text-sm text-gray-900 border-none focus:outline-none"
            />
          </div>
        </div>

        {/* Who */}
        <div className="px-6 py-3">
          <label className="block text-xs font-medium text-gray-700 mb-1">Who</label>
          <div className="flex items-center">
            <Users className="w-4 h-4 text-gray-400 mr-2" />
            <select
              value={searchData.guests}
              onChange={(e) => setSearchData({ ...searchData, guests: parseInt(e.target.value) })}
              className="text-sm text-gray-900 border-none focus:outline-none bg-transparent"
            >
              {Array.from({ length: 16 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} guest{i !== 0 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="bg-[#FF5A5F] text-white rounded-full p-4 mr-2 hover:bg-[#E00007] transition-colors"
      >
        <Search className="w-4 h-4" />
      </button>
    </form>
  );
};