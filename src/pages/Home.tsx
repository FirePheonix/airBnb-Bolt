import React, { useState, useMemo } from 'react';
import { Sliders } from 'lucide-react';
import { PropertyGrid } from '../components/PropertyGrid';
import { PropertyDetail } from '../components/PropertyDetail';
import { FilterSidebar } from '../components/FilterSidebar';
import { sampleProperties } from '../data/properties';
import { Property, SearchFilters } from '../types/Property';

interface HomeProps {
  searchFilters?: any;
}

export const Home: React.FC<HomeProps> = ({ searchFilters }) => {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    priceRange: [0, 1000],
    propertyTypes: [],
    amenities: [],
    instantBook: false
  });

  const filteredProperties = useMemo(() => {
    return sampleProperties.filter(property => {
      // Location filter
      if (filters.location && !property.location.city.toLowerCase().includes(filters.location.toLowerCase()) &&
          !property.location.country.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Price filter
      if (property.price > filters.priceRange[1]) {
        return false;
      }

      // Guests filter
      if (property.guests < filters.guests) {
        return false;
      }

      // Property type filter
      if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(property.propertyType)) {
        return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(amenity => 
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) {
          return false;
        }
      }

      // Instant book filter
      if (filters.instantBook && !property.instantBook) {
        return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            {filteredProperties.length} stay{filteredProperties.length !== 1 ? 's' : ''} found
          </h1>
          {filters.location && (
            <p className="text-gray-600 mt-1">in {filters.location}</p>
          )}
        </div>

        <button
          onClick={() => setShowFilters(true)}
          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:shadow-md transition-shadow"
        >
          <Sliders className="w-4 h-4" />
          <span>Filters</span>
        </button>
      </div>

      {/* Property Categories */}
      <div className="flex space-x-8 mb-8 overflow-x-auto pb-2">
        {[
          'All types',
          'Apartment',
          'House',
          'Villa',
          'Cabin',
          'Loft',
          'Townhouse'
        ].map((category) => (
          <button
            key={category}
            className="flex-shrink-0 text-sm font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-300 pb-2 transition-colors"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Properties Grid */}
      <PropertyGrid
        properties={filteredProperties}
        onPropertyClick={setSelectedProperty}
      />

      {/* Property Detail Modal */}
      {selectedProperty && (
        <PropertyDetail
          property={selectedProperty}
          isOpen={true}
          onClose={() => setSelectedProperty(null)}
        />
      )}

      {/* Filter Sidebar */}
      <FilterSidebar
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        onFiltersChange={setFilters}
      />
    </div>
  );
};