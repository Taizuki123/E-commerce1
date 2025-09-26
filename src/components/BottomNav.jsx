import React from "react";

const BottomNav = ({ currentPage, totalPages, nextPage, prevPage }) => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white shadow-md flex justify-center space-x-6 p-3">
      <button
        onClick={prevPage}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        ◀ Prev
      </button>
      <span className="text-sm font-medium">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={nextPage}
        disabled={currentPage === totalPages}
        className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
      >
        Next ▶
      </button>
    </div>
  );
};

export default BottomNav;
