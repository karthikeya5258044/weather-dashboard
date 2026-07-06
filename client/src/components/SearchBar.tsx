import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { useSearch } from '../hooks/useSearch';
import { City } from '../types/weather';

interface Props {
  onLocationSelect: (city: City) => void;
  darkMode: boolean;
}

const SearchBar: React.FC<Props> = ({ onLocationSelect, darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { searchQuery, searchResults, isLoading, handleSearch, clearSearch } = useSearch();

  const handleSelect = (city: City) => {
    onLocationSelect(city);
    clearSearch();
    setIsOpen(false);
  };

  return (
    <div className="mb-8 relative">
      <div className={`rounded-2xl overflow-hidden card-shadow ${darkMode ? 'bg-gray-800' : 'bg-white/20'}`}>
        <div className="flex items-center px-6 py-4">
          <Search className={`w-5 h-5 mr-3 ${darkMode ? 'text-gray-400' : 'text-white/60'}`} />
          <input
            type="text"
            placeholder="Search for a city..."
            onChange={(e) => {
              handleSearch(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => searchQuery && setIsOpen(true)}
            className={`flex-1 bg-transparent outline-none ${darkMode ? 'text-white placeholder-gray-500' : 'text-white placeholder-white/60'}`}
          />
          {searchQuery && (
            <button onClick={clearSearch} className="ml-2 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {isOpen && (searchResults.length > 0 || isLoading) && (
          <div className={`border-t ${darkMode ? 'border-gray-700 bg-gray-800' : 'bg-white/10 border-white/20'}`}>
            {isLoading ? (
              <div className="px-6 py-4 text-center"><p className={darkMode ? 'text-gray-400' : 'text-white/60'}>Searching...</p></div>
            ) : (
              <div className="max-h-64 overflow-y-auto">
                {searchResults.map((city, i) => (
                  <button key={i} onClick={() => handleSelect(city)} className={`w-full px-6 py-3 text-left hover:bg-white/10 transition-smooth`}>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-white'}`}>{city.name}</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-white/60'}`}>{city.state && `${city.state}, `}{city.country}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
