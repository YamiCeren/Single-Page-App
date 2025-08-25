// Componente Header
const Header = () => (
  <header className="header">
    <div className="header-container">
      <div className="logo-section">
        <div className="logo">Kodigo Music</div>
      </div>
      
      {/* 🔍 NUEVO: Barra de búsqueda */}
      <div className="search-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="🔍 Buscar canciones, artistas..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              handleSearch(e.target.value);
            }}
            className="search-input"
          />
          {searchTerm && (
            <button 
              className="clear-search"
              onClick={() => {
                setSearchTerm('');
                setSearchResults([]);
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <nav className="nav">
        <div className="nav-container">
          <button className="nav-btn" onClick={() => setCurrentPage('home')}>
            <span>🏠 Inicio</span>
          </button>
          <button className="nav-btn" onClick={() => setCurrentPage('discover')}>
            <span>🔍 Descubrir</span>
          </button>
          <button className="nav-btn" onClick={() => setCurrentPage('library')}>
            <span>📚 Biblioteca</span>
          </button>
        </div>
      </nav>
      
      <div className="user-section">
        <div className="user-profile">
          <div className="user-avatar">👤</div>
          <div className="user-info">
            <span className="user-name">{user?.name || 'Invitado'}</span>
            <span className="user-email">{user?.email || ''}</span>
          </div>
        </div>
      </div>
    </div>

    {/* 🔍 NUEVO: Resultados de búsqueda */}
    {searchTerm && searchResults.length > 0 && (
      <div className="search-results-dropdown">
        <div className="search-results-container">
          <div className="search-results-header">
            <h4>Resultados de búsqueda</h4>
            <span>{searchResults.length} resultados</span>
          </div>
          <div className="search-results-list">
            {searchResults.map(song => (
              <div 
                key={song.id} 
                className="search-result-item"
                onClick={() => {
                  setCurrentSong(song);
                  setSearchTerm('');
                  setSearchResults([]);
                }}
              >
                <div className="search-result-cover">🎵</div>
                <div className="search-result-info">
                  <div className="search-result-title">{song.title}</div>
                  <div className="search-result-artist">{song.artist} • {song.genre}</div>
                </div>
                <div className="search-result-duration">{song.duration}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )}

    {searchTerm && searchResults.length === 0 && (
      <div className="search-results-dropdown">
        <div className="search-no-results">
          <div>🔍</div>
          <p>No se encontraron resultados para "{searchTerm}"</p>
        </div>
      </div>
    )}
  </header>
);