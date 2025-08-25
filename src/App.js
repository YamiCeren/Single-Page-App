import { useState } from 'react';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Función para buscar canciones
  // Función para buscar canciones
const handleSearch = (term) => {
  setSearchTerm(term);
  
  if (term.trim() === '') {
    setSearchResults([]);
    setShowSearchResults(false);
    return;
  }
  
  const results = songs.filter(song =>
    song.title.toLowerCase().includes(term.toLowerCase()) ||
    song.artist.toLowerCase().includes(term.toLowerCase()) ||
    song.genre.toLowerCase().includes(term.toLowerCase())
  );
  
  setSearchResults(results);
  setShowSearchResults(true);
};

  // Datos de canciones
  const songs = [
    {
      id: 1,
      title: "Bohemian Rhapsody",
      artist: "Queen",
      duration: "5:55",
      cover: "🎵",
      genre: "Rock"
    },
    {
      id: 2,
      title: "Blinding Lights", 
      artist: "The Weeknd",
      duration: "3:22",
      cover: "🎵",
      genre: "Pop"
    },
    {
      id: 3,
      title: "Shape of You",
      artist: "Ed Sheeran",
      duration: "3:54",
      cover: "🎵",
      genre: "Pop"
    },
    {
      id: 4,
      title: "Bad Guy",
      artist: "Billie Eilish",
      duration: "3:14",
      cover: "🎵",
      genre: "Electrónica"
    }
  ];

  // Playlists destacadas
  const playlists = [
    {
      id: 1,
      title: "Éxitos del Verano",
      description: "Las mejores canciones para el verano",
      count: "25 canciones",
      cover: "☀️"
    },
    {
      id: 2,
      title: "Rock Clásico",
      description: "Los clásicos del rock de todos los tiempos",
      count: "18 canciones",
      cover: "🎸"
    },
    {
      id: 3,
      title: "Mix Relax",
      description: "Música relajante para concentrarse",
      count: "30 canciones",
      cover: "🧘"
    }
  ];
  // Componente Header
const Header = () => (
  <header className="header">
    <div className="header-container">
      <div className="logo-section">
        <div className="logo">🎵 Kodigo Music</div>
      </div>
      
      {/* 🔍 BARRA DE BÚSQUEDA */}
      <div className="search-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="🔍 Buscar canciones, artistas..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
            onFocus={() => searchTerm && setShowSearchResults(true)}
          />
          {searchTerm && (
            <button 
              className="clear-search"
              onClick={() => {
                setSearchTerm('');
                setSearchResults([]);
                setShowSearchResults(false);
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
            <span className="user-name">@{user?.username || 'Invitado'}</span>
            <span className="user-email">{user?.email || ''}</span>
          </div>
        </div>
      </div>
    </div>

    {/* 🔍 RESULTADOS DE BÚSQUEDA */}
    {showSearchResults && searchTerm && (
      <div className="search-results-dropdown">
        <div className="search-results-container">
          <div className="search-results-header">
            <h4>Resultados de búsqueda</h4>
            <span>{searchResults.length} resultado{searchResults.length !== 1 ? 's' : ''}</span>
          </div>
          
          {searchResults.length > 0 ? (
            <div className="search-results-list">
              {searchResults.map(song => (
                <div 
                  key={song.id} 
                  className="search-result-item"
                  onClick={() => {
                    setCurrentSong(song);
                    setIsPlaying(true);
                    setShowSearchResults(false);
                    setSearchTerm('');
                  }}
                >
                  <div className="search-result-cover">{song.cover}</div>
                  <div className="search-result-info">
                    <div className="search-result-title">{song.title}</div>
                    <div className="search-result-artist">{song.artist} • {song.genre}</div>
                  </div>
                  <div className="search-result-duration">{song.duration}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="search-no-results">
              <div className="no-results-icon">🔍</div>
              <p>No se encontraron resultados para "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>
    )}
  </header>
);

  // Componente Player
  const Player = () => (
    <div className="player">
      <div className="player-container">
        <div className="now-playing">
          <div className="song-cover">🎵</div>
          <div className="song-details">
            <div className="song-title">{currentSong?.title || 'Selecciona una canción'}</div>
            <div className="song-artist">{currentSong?.artist || ''}</div>
          </div>
        </div>
        
        <div className="player-controls">
          <div className="controls-container">
            <button className="control-btn">⏮</button>
            <button className="play-btn" onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? '⏸️' : '▶️'}
            </button>
            <button className="control-btn">⏭</button>
          </div>
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress"></div>
            </div>
            <div className="time-display">0:00 / {currentSong?.duration || '0:00'}</div>
          </div>
        </div>
        
        <div className="volume-control">
          <div className="volume-container">
            <button className="volume-btn">🔊</button>
            <div className="volume-bar">
              <div className="volume-level"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Página de Login (✅ FORMULARIO VALIDADO CON USERNAME)
  const LoginPage = () => {
    const [formData, setFormData] = useState({
      username: '',
      email: '',
      password: ''
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = {};

      // ✅ VALIDACIÓN DE USERNAME
      if (!formData.username) {
        newErrors.username = 'Nombre de usuario requerido';
      } else if (formData.username.length < 3) {
        newErrors.username = 'Mínimo 3 caracteres';
      } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
        newErrors.username = 'Solo letras, números y _';
      }

      // ✅ VALIDACIÓN DE EMAIL
      if (!formData.email) {
        newErrors.email = 'Email requerido';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email inválido';
      }

      // ✅ VALIDACIÓN DE CONTRASEÑA
      if (!formData.password) {
        newErrors.password = 'Contraseña requerida';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Mínimo 6 caracteres';
      }

      // ✅ SI NO HAY ERRORES, INICIAR SESIÓN
      if (Object.keys(newErrors).length === 0) {
        setUser({ 
          username: formData.username,
          name: formData.username,
          email: formData.email 
        });
        setCurrentPage('home');
      } else {
        setErrors(newErrors);
      }
    };

    return (
      <div className="login-container">
        <div className="login-background">
          <div className="login-overlay"></div>
        </div>
        
        <div className="login-content">
          <div className="login-card">
            <div className="login-header">
              <div className="login-logo">🎵</div>
              <h2>Bienvenido a Kodigo Music</h2>
              <p>Crea tu cuenta o inicia sesión</p>
            </div>
            
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-section">
                {/* ✅ NUEVO CAMPO: USERNAME */}
                <div className="input-group">
                  <label htmlFor="username">Nombre de usuario</label>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="tu_usuario"
                    value={formData.username}
                    onChange={handleChange}
                    className={errors.username ? 'error' : ''}
                  />
                  {errors.username && <span className="error-message">{errors.username}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="email">Correo electrónico</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
                
                <div className="input-group">
                  <label htmlFor="password">Contraseña</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? 'error' : ''}
                  />
                  {errors.password && <span className="error-message">{errors.password}</span>}
                </div>
              </div>
              
              <div className="form-actions">
                <button type="submit" className="login-btn">
                  <span>🎵 Crear Cuenta / Iniciar Sesión</span>
                </button>
              </div>
            </form>
            
            <div className="login-footer">
              <div className="demo-info">
                <div className="info-icon">💡</div>
                <div className="info-content">
                  <p>Para probar la aplicación:</p>
                  <ul>
                    <li>Username: mínimo 3 caracteres (solo letras, números, _)</li>
                    <li>Email: formato válido</li>
                    <li>Contraseña: mínimo 6 caracteres</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Página Home
  const HomePage = () => (
    <div className="page-container">
      <div className="page-content">
        <div className="hero-section">
          <div className="hero-content">
            
            <p>Descubre nueva música y crea tus playlists favoritas🎵</p>
          </div>
        </div>
        
        <div className="content-section">
          <div className="section-header">
            <h2>Playlists destacadas</h2>
            <button className="see-all-btn">Ver todas</button>
          </div>
          
          <div className="playlists-grid">
            {playlists.map(playlist => (
              <div key={playlist.id} className="playlist-card">
                <div className="playlist-cover">
                  <div className="cover-icon">{playlist.cover}</div>
                </div>
                <div className="playlist-info">
                  <h3>{playlist.title}</h3>
                  <p>{playlist.description}</p>
                  <span className="playlist-count">{playlist.count}</span>
                </div>
                <div className="playlist-actions">
                  <button className="play-btn">▶️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="content-section">
          <div className="section-header">
            <h2>Recientemente reproducido</h2>
          </div>
          
          <div className="songs-list">
            {songs.slice(0, 3).map(song => (
              <div key={song.id} className="song-item">
                <div className="song-number">#{song.id}</div>
                <div className="song-main">
                  <div className="song-cover">🎵</div>
                  <div className="song-details">
                    <h4>{song.title}</h4>
                    <p>{song.artist}</p>
                  </div>
                </div>
                <div className="song-duration">{song.duration}</div>
                <div className="song-actions">
                  <button className="action-btn">❤️</button>
                  <button className="action-btn">▶️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Página Discover
  const DiscoverPage = () => (
    <div className="page-container">
      <div className="page-content">
        <div className="discover-header">
          <h1>Descubrir Música 🎧</h1>
          <p>Explora nuevas canciones y artistas</p>
        </div>
        
        <div className="filters-section">
          <div className="filters-container">
            <h3>Géneros musicales</h3>
            <div className="genre-tags">
              <span className="genre-tag">🎵 Todos</span>
              <span className="genre-tag">🎸 Rock</span>
              <span className="genre-tag">🎤 Pop</span>
              <span className="genre-tag">🎧 Electrónica</span>
              <span className="genre-tag">🎷 Jazz</span>
            </div>
          </div>
        </div>
        
        <div className="content-section">
          <div className="section-header">
            <h2>Todas las canciones</h2>
            <div className="sort-options">
              <select className="sort-select">
                <option>Ordenar por: Popularidad</option>
                <option>Ordenar por: Más recientes</option>
                <option>Ordenar por: A-Z</option>
              </select>
            </div>
          </div>
          
          <div className="songs-grid">
            {songs.map(song => (
              <div key={song.id} className="song-card" onClick={() => setCurrentSong(song)}>
                <div className="card-content">
                  <div className="song-cover-large">{song.cover}</div>
                  <div className="song-info">
                    <h4>{song.title}</h4>
                    <p>{song.artist}</p>
                    <div className="song-meta">
                      <span className="song-genre">{song.genre}</span>
                      <span className="song-duration">{song.duration}</span>
                    </div>
                  </div>
                  <div className="card-actions">
                    <button className="card-btn">❤️</button>
                    <button className="card-btn">▶️</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="featured-artists">
          <div className="section-header">
            <h2>Artistas destacados</h2>
          </div>
          <div className="artists-grid">
            <div className="artist-card">
              <div className="artist-avatar">👑</div>
              <h4>Queen</h4>
              <p>Rock • 45M oyentes</p>
            </div>
            <div className="artist-card">
              <div className="artist-avatar">🌙</div>
              <h4>The Weeknd</h4>
              <p>Pop • 85M oyentes</p>
            </div>
            <div className="artist-card">
              <div className="artist-avatar">🧔</div>
              <h4>Ed Sheeran</h4>
              <p>Pop • 109M oyentes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Página Library
  const LibraryPage = () => (
    <div className="page-container">
      <div className="page-content">
        <div className="library-header">
          <h1>Mi Biblioteca 📚</h1>
          <p>Tus playlists and canciones favoritas</p>
        </div>
        
        <div className="library-stats">
          <div className="stat-card">
            <div className="stat-icon">🎵</div>
            <div className="stat-info">
              <h3>124</h3>
              <p>Canciones guardadas</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📁</div>
            <div className="stat-info">
              <h3>8</h3>
              <p>Playlists</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏱️</div>
            <div className="stat-info">
              <h3>14h</h3>
              <p>Tiempo escuchado</p>
            </div>
          </div>
        </div>
        
        <div className="content-section">
          <div className="section-header">
            <h2>Mis Playlists</h2>
            <button className="create-btn">+ Crear playlist</button>
          </div>
          
          <div className="playlists-grid">
            {playlists.map(playlist => (
              <div key={playlist.id} className="playlist-card">
                <div className="playlist-cover">
                  <div className="cover-icon">{playlist.cover}</div>
                </div>
                <div className="playlist-info">
                  <h3>{playlist.title}</h3>
                  <p>{playlist.description}</p>
                  <span className="playlist-count">{playlist.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="content-section">
          <div className="section-header">
            <h2>Canciones favoritas</h2>
          </div>
          
          <div className="favorites-list">
            {songs.map(song => (
              <div key={song.id} className="favorite-item">
                <div className="fav-number">#{song.id}</div>
                <div className="fav-main">
                  <div className="fav-cover">🎵</div>
                  <div className="fav-details">
                    <h4>{song.title}</h4>
                    <p>{song.artist}</p>
                  </div>
                </div>
                <div className="fav-duration">{song.duration}</div>
                <div className="fav-actions">
                  <button className="fav-btn">❤️</button>
                  <button className="fav-btn">▶️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Render principal
  if (!user) {
    return <LoginPage />;
  }

  return (
    <div className="App">
      <Header />
      <main className="main-content">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'discover' && <DiscoverPage />}
        {currentPage === 'library' && <LibraryPage />}
      </main>
      {currentSong && <Player />}
    </div>
  );
}

export default App;