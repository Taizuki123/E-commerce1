import React, { useState, useEffect } from "react";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  const [localSearch, setLocalSearch] = useState(searchTerm || "");
  const [history, setHistory] = useState([]);

  // sync local input when parent searchTerm changes
  useEffect(() => {
    setLocalSearch(searchTerm || "");
  }, [searchTerm]);

  const handleSearch = (term) => {
    if (!term || !term.trim()) return;
    setSearchTerm(term);

    setHistory((prev) => {
      const updated = [term, ...prev.filter((h) => h !== term)];
      return updated.slice(0, 5);
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch(localSearch);
  };

  const removeFromHistory = (term) => {
    setHistory((prev) => prev.filter((h) => h !== term));
  };

  return (
    <div className="search-bar mb-4 flex flex-col items-center">
      <div className="relative w-72">
        <input
          type="text"
          placeholder="Search..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          className="border rounded-md px-3 py-2 w-full"
        />
      </div>

      {history.length > 0 && (
        <div className="mt-2 w-72 text-left">
          <p className="text-sm text-gray-500 mb-1">Recent searches:</p>
          <div className="flex flex-col gap-1">
            {history.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-gray-200 rounded-md px-2 py-1 text-sm"
              >
                <button
                  onClick={() => handleSearch(item)}
                  className="flex-1 text-left hover:underline"
                >
                  {item}
                </button>
                <button
                  onClick={() => removeFromHistory(item)}
                  className="text-red-500 ml-2 hover:text-red-700"
                  aria-label={`Remove ${item}`}
                >
                  ❌
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
