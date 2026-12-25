
import React from "react";

function Header({ onSearch }) {
  return (
    <header className="flex flex-col items-center justify-center gap-4 border-b border-gray-200 bg-white px-5 py-6 sm:flex-row sm:justify-between">
      <h2 className="text-2xl font-semibold text-gray-800">
        Welcome to Drive
      </h2>

      <input
        type="text"
        placeholder="Search in Drive"
        onChange={(e) => onSearch(e.target.value)}
        className="w-full rounded-full border border-gray-200 px-5 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-[300px]"
      />
    </header>
  );
}

export default Header;
