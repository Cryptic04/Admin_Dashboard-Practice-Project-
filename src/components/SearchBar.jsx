import './SearchBar.css'
function SearchBar({ searchTerm, onSearchChange }) {
  return (
      <div className="search-container">
          <input
              type="text" placeholder="Search by name ,email or role..."
              value={searchTerm} onChange={(e)=>onSearchChange(e.target.value) }
          />
      </div>
  );
}

export default SearchBar;