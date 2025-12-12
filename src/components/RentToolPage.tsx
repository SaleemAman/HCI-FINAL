import { useState, useRef } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { CheckCircle, Wrench, Clock } from 'lucide-react';
import { WishlistItem } from '../App';
import { RentalModal } from './RentalModal';

interface RentToolPageProps {
  onNavigate: (page: string) => void;
  onCartClick: () => void;
  onLoginClick: () => void;
  onWishlistClick: () => void;
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onMenuClick: () => void;
}

interface RentalTool {
  id: number;
  name: string;
  image: string;
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  deposit: number;
  category: string;
  available: boolean;
}

const rentalTools: RentalTool[] = [
  {
    id: 1,
    name: 'Professional Hammer Drill',
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400',
    dailyRate: 25,
    weeklyRate: 120,
    monthlyRate: 400,
    deposit: 100,
    category: 'Power Tools',
    available: true
  },
  {
    id: 2,
    name: 'Circular Saw Professional',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400',
    dailyRate: 30,
    weeklyRate: 150,
    monthlyRate: 500,
    deposit: 150,
    category: 'Power Tools',
    available: true
  },
  {
    id: 3,
    name: 'Pressure Washer 3000 PSI',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400',
    dailyRate: 45,
    weeklyRate: 200,
    monthlyRate: 650,
    deposit: 200,
    category: 'Garden Tools',
    available: true
  },
  {
    id: 4,
    name: 'Concrete Mixer',
    image: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=400',
    dailyRate: 50,
    weeklyRate: 250,
    monthlyRate: 800,
    deposit: 250,
    category: 'Electricals',
    available: true
  },
  {
    id: 5,
    name: 'Ladder 20ft Extension',
    image: 'https://images.unsplash.com/photo-1581092918484-8313e1f6b7c1?w=400',
    dailyRate: 15,
    weeklyRate: 70,
    monthlyRate: 200,
    deposit: 75,
    category: 'Garden Tools',
    available: true
  },
  {
    id: 6,
    name: 'Tile Cutter Professional',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400',
    dailyRate: 35,
    weeklyRate: 180,
    monthlyRate: 550,
    deposit: 150,
    category: 'Electricals',
    available: true
  },
  {
    id: 7,
    name: 'Electric Chainsaw',
    image: 'https://images.unsplash.com/photo-1627389955177-e378209a5ad1?w=400',
    dailyRate: 40,
    weeklyRate: 190,
    monthlyRate: 600,
    deposit: 175,
    category: 'Power Tools',
    available: true
  },
  {
    id: 8,
    name: 'Garden Tiller Rotavator',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
    dailyRate: 55,
    weeklyRate: 260,
    monthlyRate: 850,
    deposit: 220,
    category: 'Garden Tools',
    available: true
  }
];

export function RentToolPage({
  onNavigate,
  onCartClick,
  onLoginClick,
  onWishlistClick,
  cartCount,
  wishlistCount,
  searchQuery,
  setSearchQuery,
  onMenuClick
}: RentToolPageProps) {
  const [selectedTool, setSelectedTool] = useState<RentalTool | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleToolSelect = (tool: RentalTool) => {
    setSelectedTool(tool);
    setIsModalOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitSuccess = () => {
    setShowSuccess(true);
    
    // Reset success message after 4 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
  };

  // Filter tools by category
  const filteredTools = categoryFilter === 'All' 
    ? rentalTools 
    : rentalTools.filter(tool => tool.category === categoryFilter);

  // Get unique categories
  const categories = ['All', ...Array.from(new Set(rentalTools.map(tool => tool.category)))];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header
        onCartClick={onCartClick}
        onLoginClick={onLoginClick}
        onWishlistClick={onWishlistClick}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onMenuClick={onMenuClick}
      />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Page Header - Compact */}
        <div className="mb-4">
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={() => onNavigate('home')}
              className="text-gray-600 hover:text-red-600 transition-colors text-sm"
            >
              ← Back to Home
            </button>
          </div>
          <h1 className="text-3xl text-gray-900 mb-1">Rent Professional Tools</h1>
          <p className="text-sm text-gray-600">High-quality equipment for your projects - Daily, Weekly, or Monthly rentals</p>
        </div>

        {/* Category Filter */}
        <div className="mb-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setCategoryFilter(category)}
                className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                  categoryFilter === category
                    ? 'bg-red-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-4 bg-green-50 border-2 border-green-500 rounded-xl p-4 flex items-center gap-3 animate-slide-up shadow-lg">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <div>
              <h3 className="text-sm text-green-900 font-semibold">Rental Request Submitted Successfully!</h3>
              <p className="text-xs text-green-700">We'll contact you shortly to confirm your rental booking and arrange pickup.</p>
            </div>
          </div>
        )}

        {/* Tools Grid */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-gray-900">
              Available Tools <span className="text-gray-500">({filteredTools.length})</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all p-4 cursor-pointer border-2 border-transparent hover:border-red-600 group"
                onClick={() => handleToolSelect(tool)}
              >
                <div className="relative mb-3 overflow-hidden rounded-lg">
                  <img
                    src={tool.image}
                    alt={tool.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {tool.available && (
                    <span className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium shadow-lg">
                      Available
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full mb-2">
                  {tool.category}
                </span>
                
                <h3 className="text-base text-gray-900 mb-3 group-hover:text-red-600 transition-colors">{tool.name}</h3>
                
                <div className="space-y-1 text-sm mb-3 bg-gray-50 rounded-lg p-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Daily:</span>
                    <span className="text-red-600 font-semibold">${tool.dailyRate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weekly:</span>
                    <span className="text-red-600 font-semibold">${tool.weeklyRate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monthly:</span>
                    <span className="text-red-600 font-semibold">${tool.monthlyRate}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Deposit:</span>
                    <span className="text-gray-900 font-medium">${tool.deposit}</span>
                  </div>
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToolSelect(tool);
                  }}
                  className="w-full py-2.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-all shadow-sm hover:shadow-md"
                >
                  Rent This Tool
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Info Section - Compact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
              <Clock className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-base text-gray-900 mb-2 font-semibold">Flexible Rental Periods</h3>
            <p className="text-sm text-gray-600">Choose from daily, weekly, or monthly rentals to fit your project timeline</p>
          </div>
          
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
              <CheckCircle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-base text-gray-900 mb-2 font-semibold">Quality Guaranteed</h3>
            <p className="text-sm text-gray-600">All tools professionally maintained, inspected, and ready to use</p>
          </div>
          
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
              <Wrench className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-base text-gray-900 mb-2 font-semibold">Expert Support</h3>
            <p className="text-sm text-gray-600">Free training and 24/7 technical support with every rental</p>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-8 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-6 border border-red-100">
          <h2 className="text-xl text-gray-900 mb-4">How Renting Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="bg-red-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 text-lg font-bold">1</div>
              <p className="text-sm text-gray-700 font-medium">Select Your Tool</p>
            </div>
            <div className="text-center">
              <div className="bg-red-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 text-lg font-bold">2</div>
              <p className="text-sm text-gray-700 font-medium">Fill Rental Form</p>
            </div>
            <div className="text-center">
              <div className="bg-red-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 text-lg font-bold">3</div>
              <p className="text-sm text-gray-700 font-medium">We Contact You</p>
            </div>
            <div className="text-center">
              <div className="bg-red-600 text-white w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 text-lg font-bold">4</div>
              <p className="text-sm text-gray-700 font-medium">Pick Up & Use</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Rental Modal */}
      <RentalModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTool(null);
        }}
        tool={selectedTool}
        onSubmitSuccess={handleSubmitSuccess}
      />
    </div>
  );
}
