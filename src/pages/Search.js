// src/pages/Search.jsx
import React from 'react';
import SearchForm from '../components/SearchForm';

const Search = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Buscar música</h2>
      <SearchForm />
    </div>
  );
};

export default Search;
