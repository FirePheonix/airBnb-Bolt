import React, { useState } from 'react';
import { X, Sliders } from 'lucide-react';
import { SearchFilters } from '../types/Property';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  isOpen,
  onClose,
  filters,
  onFiltersChange
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const propertyTypes = [
    'apartment',
    'house',
    'villa',
    'cabin',
    'loft',
    'townhouse'
  ];

  const amenities = [
    'WiFi',
    'Kitchen',
    'Pool',
    'Parking',
    'Air conditioning',
    'Gym',
    'Pet friendly',
    'Hot tub',
    'Fireplace',
    'Beach access'
  ];

  const handleApplyFilters = () => {
    onFiltersChange(localFilters);
    onClose();
  };

  const clearFilters = () => {
    const clearedFilters: SearchFilters = {
      location: '',
      checkIn: '',
      checkOut: '',
      guests: 1,
      priceRange: [0, 1000],
      propertyTypes: [],
      amenities: [],
      instantBook: false
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-80 bg-white z-50 shadow-xl overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Filters</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Price Range */}
          <div className="mb-8">
            <h3 className="font-medium mb-4">Price range</h3>
            <div className="space-y-4">
              <input
                type="range"
                min="0"
                max="1000"
                value={localFilters.priceRange[1]}
                onChange={(e) => setLocalFilters({
                  ...localFilters,
                  priceRange: [0, parseInt(e.target.value)]
                })}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>$0</span>
                <span>${localFilters.priceRange[1]}+</span>
              </div>
            </div>
          </div>

          {/* Property Type */}
          <div className="mb-8">
            <h3 className="font-medium mb-4">Property type</h3>
            <div className="grid grid-cols-2 gap-3">
              {propertyTypes.map((type) => (
                <label key={type} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={localFilters.propertyTypes.includes(type)}
                    onChange={(e) => {
                      const updated = e.target.checked
                        ? [...localFilters.propertyTypes, type]
                        : localFilters.propertyTypes.filter(t => t !== type);
                      setLocalFilters({ ...localFilters, propertyTypes: updated });
                    }}
                    className="w-4 h-4 text-[#FF5A5F] border-gray-300 rounded focus:ring-[#FF5A5F]"
                  />
                  <span className="text-sm capitalize">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="mb-8">
            <h3 className="font-medium mb-4">Amenities</h3>
            <div className="space-y-3">
              {amenities.map((amenity) => (
                <label key={amenity} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={localFilters.amenities.includes(amenity)}
                    onChange={(e) => {
                      const updated = e.target.checked
                        ? [...localFilters.amenities, amenity]
                        : localFilters.amenities.filter(a => a !== amenity);
                      setLocalFilters({ ...localFilters, amenities: updated });
                    }}
                    className="w-4 h-4 text-[#FF5A5F] border-gray-300 rounded focus:ring-[#FF5A5F]"
                  />
                  <span className="text-sm">{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Instant Book */}
          <div className="mb-8">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={localFilters.instantBook}
                onChange={(e) => setLocalFilters({ ...localFilters, instantBook: e.target.checked })}
                className="w-4 h-4 text-[#FF5A5F] border-gray-300 rounded focus:ring-[#FF5A5F]"
              />
              <span className="text-sm">Instant Book</span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              onClick={clearFilters}
              className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Clear all
            </button>
            <button
              onClick={handleApplyFilters}
              className="flex-1 py-3 bg-[#FF5A5F] text-white rounded-lg hover:bg-[#E00007] transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  );
};