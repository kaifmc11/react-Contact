import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <div className="side-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search contact"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
