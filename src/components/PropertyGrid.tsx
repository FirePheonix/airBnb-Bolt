import React from 'react';
import { PropertyCard } from './PropertyCard';
import { Property } from '../types/Property';

interface PropertyGridProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
}

export const PropertyGrid: React.FC<PropertyGridProps> = ({ properties, onPropertyClick }) => {
  if (properties.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
        <p className="text-gray-600">Try adjusting your search filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          onClick={() => onPropertyClick(property)}
        />
      ))}
    </div>
  );
};