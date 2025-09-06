import React, { useState } from 'react';
import { X, Star, Heart, Share, ChevronLeft, ChevronRight, MapPin, Shield, Medal, Users, Bed, Bath, Wifi, Car, Tv, Twitch as Kitchen, AirVent, Waves, Dumbbell } from 'lucide-react';
import { Property } from '../types/Property';
import { BookingModal } from './BookingModal';

interface PropertyDetailProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

const amenityIcons: { [key: string]: React.ComponentType<{ className?: string }> } = {
  'WiFi': Wifi,
  'Parking': Car,
  'Kitchen': Kitchen,
  'Air conditioning': AirVent,
  'Pool': Waves,
  'Gym': Dumbbell,
  'TV': Tv
};

export const PropertyDetail: React.FC<PropertyDetailProps> = ({ property, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!isOpen) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto">
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between z-10">
              <h1 className="text-2xl font-semibold text-gray-900">{property.title}</h1>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <Share className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Image Gallery */}
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-6">
                <img
                  src={property.images[currentImageIndex]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                
                {property.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-800" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-800" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {property.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Property Info */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span className="text-lg font-medium text-gray-900">
                          {property.location.city}, {property.location.country}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-current text-gray-900" />
                        <span className="font-medium">{property.rating}</span>
                        <span className="text-gray-500">({property.reviewCount} reviews)</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-gray-600 mb-4">
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{property.guests} guests</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Bed className="w-4 h-4" />
                        <span>{property.bedrooms} bedroom{property.bedrooms !== 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Bath className="w-4 h-4" />
                        <span>{property.bathrooms} bathroom{property.bathrooms !== 1 ? 's' : ''}</span>
                      </div>
                    </div>

                    <div className="capitalize text-sm font-medium text-[#FF5A5F] mb-4">
                      {property.propertyType}
                    </div>
                  </div>

                  {/* Host Info */}
                  <div className="border-t border-gray-200 pt-6">
                    <div className="flex items-center space-x-4">
                      <img
                        src={property.host.avatar}
                        alt={property.host.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium text-gray-900">Hosted by {property.host.name}</h3>
                          {property.host.isSuperhost && (
                            <div className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-full">
                              <Medal className="w-3 h-3 text-[#FF5A5F]" />
                              <span className="text-xs font-medium">Superhost</span>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">Joined in {property.host.joinedDate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="border-t border-gray-200 pt-6">
                    <p className="text-gray-700 leading-relaxed">{property.description}</p>
                  </div>

                  {/* Amenities */}
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {property.amenities.map((amenity) => {
                        const Icon = amenityIcons[amenity];
                        return (
                          <div key={amenity} className="flex items-center space-x-3">
                            {Icon ? (
                              <Icon className="w-5 h-5 text-gray-600" />
                            ) : (
                              <div className="w-5 h-5 bg-gray-300 rounded" />
                            )}
                            <span className="text-gray-700">{amenity}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* House Rules */}
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-xl font-semibold mb-4">House rules</h3>
                    <ul className="space-y-2">
                      {property.houseRules.map((rule, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <Shield className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Booking Card */}
                <div className="lg:col-span-1">
                  <div className="sticky top-6 bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-semibold">${property.price}</span>
                        <span className="text-gray-600">night</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-current text-gray-900" />
                        <span className="text-sm font-medium">{property.rating}</span>
                        <span className="text-sm text-gray-500">({property.reviewCount})</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowBookingModal(true)}
                      className="w-full bg-[#FF5A5F] text-white py-3 rounded-lg font-medium hover:bg-[#E00007] transition-colors"
                    >
                      Reserve
                    </button>

                    <p className="text-center text-sm text-gray-600 mt-2">
                      You won't be charged yet
                    </p>

                    {property.instantBook && (
                      <div className="flex items-center justify-center space-x-2 mt-4 text-sm text-green-600">
                        <Shield className="w-4 h-4" />
                        <span>Instant Book</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookingModal
        property={property}
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
      />
    </>
  );
};