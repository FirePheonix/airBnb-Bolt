import React, { useState } from 'react';
import { Header } from './components/Header';
import { Home } from './pages/Home';

function App() {
  const [searchFilters, setSearchFilters] = useState<any>(null);

  const handleSearch = (filters: any) => {
    setSearchFilters(filters);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onSearch={handleSearch} />
      <Home searchFilters={searchFilters} />
    </div>
  );
}

export default App;