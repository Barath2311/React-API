import React from 'react';

const SearchFilters = ({ criteria, setCriteria, query, setQuery, onSearch }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch();
  };

  return (
    <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: 'var(--radius-lg)', display: 'flex', gap: '12px', width: '100%', maxWidth: '650px', margin: '2rem auto', flexWrap: 'wrap' }}>
      <select 
        value={criteria} 
        onChange={(e) => { setCriteria(e.target.value); setQuery(''); }} 
        style={{ background: '#222533', color: '#fff', border: '1px solid var(--border-glass)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none', cursor: 'pointer', flex: '1 1 150px' }}
      >
        <option value="s">Search by Name</option>
        <option value="f">First Letter</option>
        <option value="c">Category</option>
        <option value="a">Area Origin</option>
      </select>
      
      <input 
        type="text" 
        placeholder={criteria === 'f' ? "Type a starting letter (e.g., b)..." : criteria === 'c' ? "Type a category (e.g., Seafood)..." : criteria === 'a' ? "Type an area (e.g., Canadian)..." : "Type meal name (e.g., Arrabiata)..."} 
        value={query} 
        onChange={(e) => setQuery(e.target.value)} 
        onKeyDown={handleKeyDown}
        style={{ background: '#222533', color: '#fff', border: '1px solid var(--border-glass)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', outline: 'none', flex: '2 1 250px' }}
      />
      
      <button 
        onClick={onSearch} 
        style={{ background: 'var(--accent)', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', fontWeight: '600', cursor: 'pointer', transition: 'var(--transition)', flex: '1 1 auto' }}
        onMouseOver={(e) => e.target.style.background = 'var(--accent-hover)'}
        onMouseOut={(e) => e.target.style.background = 'var(--accent)'}
      >
        Search
      </button>
    </div>
  );
};

export default SearchFilters;