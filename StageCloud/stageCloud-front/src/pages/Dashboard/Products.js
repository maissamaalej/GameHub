import React, { useState, useEffect } from 'react';
import { Button, Dropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { 
  House, People, BoxSeam, Cart, Gear, 
  PersonCircle, Bell, MoonStars, Sun,
  Person, BoxArrowRight, Plus, Pencil, Trash
} from 'react-bootstrap-icons';
import API_URL from '../../api';
const handleLogout = () => {
  const confirmed = window.confirm("Êtes-vous sûr de vouloir vous déconnecter ?");
  if (confirmed) {
    localStorage.removeItem('user');
    window.location.href = '/login';
  }
};

const Product = () => {
  const [darkMode, setDarkMode] = useState(false);
 
  const [games, setGames] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
    const toggleDarkMode = () => setDarkMode(!darkMode);
const [user] = useState(() => {
  const userData = localStorage.getItem('user');
  return userData ? JSON.parse(userData) : null;
});
  const [filters, setFilters] = useState({
    platform: [],
    price: [],
    availability: [],
    genre: [],
    rating: [],
  });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  useEffect(() => {

    fetch(`${API_URL}/api/jeux`)
      .then(res => res.json())
      .then(data => setGames(data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filters]);

  const handleCheckbox = (category, value) => {
    setFilters(prev => {
      const items = prev[category].includes(value)
        ? prev[category].filter(v => v !== value)
        : [...prev[category], value];
      return { ...prev, [category]: items };
    });
  };

  const handleDeleteGame = (gameId) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce jeu ?")) {
      fetch(`${API_URL}/api/jeux/${gameId}`, {
        method: 'DELETE'
      })
      .then(() => {
        setGames(games.filter(game => game.id !== gameId));
        alert('Jeu supprimé avec succès');
      })
      .catch(err => {
        console.error(err);
        alert('Erreur lors de la suppression');
      });
    }
  };

  const filteredGames = games
    .filter(game => game.titre?.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(game => {
      if (filters.platform.length && !filters.platform.includes(game.plateforme)) return false;
      if (filters.genre.length && !filters.genre.includes(game.genre)) return false;
      if (filters.availability.length && !filters.availability.includes(game.disponibilite)) return false;
      if (filters.rating.length && game.notes < parseInt(filters.rating[0])) return false;
      if (filters.price.length) {
        const priceCheck = filters.price.some(priceRange => {
          if (priceRange === '< 20 TND') return game.prix < 20;
          if (priceRange === '20TND-70TND') return game.prix >= 20 && game.prix <= 70;
          if (priceRange === '> 70 TND') return game.prix > 70;
          return true;
        });
        if (!priceCheck) return false;
      }
      return true;
    });

  const totalPages = Math.ceil(filteredGames.length / pageSize);
  const paginatedGames = filteredGames.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <>
      <style>{`
        .sidebar-link {
          color: white;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 60px;
          transition: transform 0.2s ease, color 0.2s ease;
          font-size: 1.1rem;
          position: relative;
        }
        .sidebar-link:hover {
          color: #6f00ffff;
          animation: pulse-white 1s infinite;
          transform: scale(1.1);
        }
        
        .settings-menu {
          background: ${darkMode ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.2)'};
          border-radius: 8px;
          margin-top: 0.5rem;
          overflow: hidden;
          animation: fadeIn 0.2s ease-out;
        }
        
        .settings-item {
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          color: white;
          text-decoration: none;
          transition: all 0.2s;
        }
        
        .settings-item:hover {
          background: ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
          padding-left: 1.2rem;
        }
        
        .settings-item .icon {
          margin-right: 0.75rem;
          width: 20px;
          display: flex;
          justify-content: center;
        }
        
        @keyframes pulse-white {
          0% { text-shadow: 0 0 5px #6f00ffff; }
          50% { text-shadow: 0 0 15px #6f00ffff; }
          100% { text-shadow: 0 0 5px #6f00ffff; }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

       .game-card {
  position: relative;
  transition: all 0.3s ease;
  height: 100%; // Assure que toutes les cartes ont la même hauteur
}

        .game-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }

        .action-buttons {
          position: absolute;
          top: 10px;
          right: 10px;
          display: flex;
          gap: 5px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .game-card:hover .action-buttons {
          opacity: 1;
        }

        .game-card .card-img-top {
  height: 180px; // Réduit la hauteur de l'image
  width: 100%;
  object-fit: cover; // Garantit que l'image couvre tout l'espace sans déformation
  border-top-left-radius: calc(0.25rem - 1px);
  border-top-right-radius: calc(0.25rem - 1px);
}

.game-card .card-body {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  height: calc(100% - 180px); // Ajuste la hauteur du corps en fonction de l'image
}
      `}</style>
  
      <div style={{
        display: 'flex',
        minHeight: '100vh',
        backgroundImage: "url('/assets/images/bg-fixed-2.jpg')",
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}>
        {/* Sidebar */}
        <div style={{
          width: '240px',
          backgroundColor: darkMode ? '#212529' : '#343a40',
          borderRight: '1px solid #dee2e6',
          color: 'white',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          alignItems: 'center',
        }}>
          {/* Logo */}
          <div style={{
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <img 
              src="/assets/images/gameH.png" 
              alt="Logo de l'application"
              style={{ 
                maxWidth: '60%',
                height: 'auto',
                objectFit: 'contain'
              }}
            />
          </div>
  
          <ul className="list-unstyled sidebar-menu">
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/dashboard" className="sidebar-link">
                <House size={22} className="me-2" />
                <span>Dashboard</span>
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/ListUser" className="sidebar-link">
                <People size={22} className="me-2" />
                <span>Users</span>
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/products" className="sidebar-link">
                <BoxSeam size={22} className="me-2" />
                <span>Products</span>
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/ListOrder" className="sidebar-link">
                <Cart size={22} className="me-2" />
                <span>Orders</span>
              </a>
            </li>
            <li style={{ marginTop: '1rem' }}>
              <Dropdown>
                <Dropdown.Toggle variant="secondary" className="d-flex align-items-center gap-2">
                  <Gear size={18} />
                  <span>Settings</span>
                </Dropdown.Toggle>
                <Dropdown.Menu className={darkMode ? 'bg-dark text-white' : 'bg-light'}>
                  <Dropdown.Item href="/admin/edit-profile" className="d-flex align-items-center">
                    <Person size={16} className="me-2" />
                    Edit Profile
                  </Dropdown.Item>
                  <Dropdown.Item onClick={handleLogout} className="d-flex align-items-center">
                    <BoxArrowRight size={16} className="me-2" />
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </li>
          </ul>
        </div>
  
        {/* Main Content */}
        <div style={{ flexGrow: 1, padding: '2rem', color: 'white' }}>
          {/* Top Bar */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {user?.image ? (
                <img
                  src={`${API_URL}${user.image}`}
                  alt="profil"
                  style={{ width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover' }}
                />
              ) : (
                <PersonCircle size={35} />
              )}
              <span style={{ fontWeight: '600' }}>{user?.nom || 'User'}</span>
            </div>
            
            <Button
              variant={darkMode ? 'light' : 'dark'}
              onClick={toggleDarkMode}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              {darkMode ? <Sun /> : <MoonStars />}
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </Button>
  
            <div style={{ position: 'relative', color: 'white' }}>
              <Bell size={30} />
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: 'red',
                color: 'white',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700'
              }}>0</span>
            </div>
          </div>

          <div className="row">
            {/* Filters Sidebar */}
            <div className="col-lg-3 mb-4">
              <div style={{
                backgroundColor: '#1f262b',
                color: 'white',
                padding: '20px',
                borderRadius: '8px'
              }}>
                <h4>Filters</h4>
                {['Platform', 'Price', 'Availability', 'Genre', 'Rating'].map((filter, i) => (
                  <div className="mb-3" key={i}>
                    <h6>{filter}</h6>
                    {(() => {
                      const options = {
                        Platform: ['Nintendo Switch', 'PS5', 'Xbox', 'PS4'],
                        Price: ['< Dt20', 'Dt20-Dt70', '> Dt70'],
                        Availability: ['In stock', 'Out of stock'],
                        Genre: ['Action', 'Adventure', 'RPG', 'Racing', 'Platformer', 'Shooter', 'Survival-Horror', 'BattleRoyale','Fighting','Rhythm'],
                        Rating: ['1', '2', '3', '4']
                      }[filter];
                      return options.map(opt => (
                        <div key={opt} className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`${filter}-${opt}`}
                            checked={filters[filter.toLowerCase()].includes(opt)}
                            onChange={() => handleCheckbox(filter.toLowerCase(), opt)}
                          />
                          <label className="form-check-label" htmlFor={`${filter}-${opt}`}>
                            {filter === 'Rating' ? `${opt}+ stars` : opt}
                          </label>
                        </div>
                      ));
                    })()}
                  </div>
                ))}
              </div>
            </div>

            {/* Main Content Area */}
            <div className="col-lg-9">
              {/* Search and Add Product */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="nk-decorated-h-2" style={{ color: 'white' }}>
                  <span><span className="text-main-1">Featured</span> Games</span>
                </h3>
                <div className="d-flex">
                  <input
                    type="text"
                    className="form-control me-2"
                    placeholder="Search games..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    style={{ width: '300px' }}
                  />
                  <Link 
                    to="/jeu/add-product" 
                    className="btn btn-primary d-flex align-items-center"
                    style={{ backgroundColor: '#dd163b', borderColor: '#dd163b' }}
                  >
                    <Plus size={16} className="me-1" />
                    Add Product
                  </Link>
                </div>
              </div>

              {/* Games Grid */}
                <div className="row">
                {paginatedGames.length === 0 ? (
                    <div className="col-12 text-center py-5">
                    <h4 style={{ color: 'white' }}>No games found matching your criteria</h4>
                    </div>
                        ) : (
                    paginatedGames.map((game, idx) => (
                    <div key={idx} className="col-xl-3 col-lg-4 col-md-6 mb-4"> {/* Modifié ici */}
                        <div className="game-card card h-100" style={{ 
                        backgroundColor: darkMode ? '#2c3034' : '#f8f9fa',
                        border: 'none'
                        }}>
                        <div className="position-relative" style={{ overflow: 'hidden' }}> {/* Ajout de overflow hidden */}
                            <img
                            src={game.image || '/assets/images/placeholder-md.jpg'}
                            className="card-img-top"
                            alt={game.titre}
                            style={{ 
                                height: '180px',
                                width: '100%',
                                objectFit: 'cover',
                                transition: 'transform 0.3s ease' // Ajout pour un effet de zoom au survol
                            }}
                            />
                            <div className="action-buttons">
                            <Link 
                                to={`/admin/edit-product/${game.id}`}
                                className="btn btn-sm btn-warning"
                                title="Edit"
                            >
                                <Pencil size={12} />
                            </Link>
                            <button 
                                onClick={() => handleDeleteGame(game.id)}
                                className="btn btn-sm btn-danger"
                                title="Delete"
                            >
                                <Trash size={12} />
                            </button>
                            </div>
                        </div>
                        <div className="card-body d-flex flex-column">
                            <h5 className="card-title" style={{ 
                            color: darkMode ? 'white' : 'black',
                            fontSize: '1rem', // Taille de police réduite
                            marginBottom: '0.5rem'
                            }}>
                            {game.titre}
                            </h5>
                            <p className="card-text small" style={{ 
                            color: darkMode ? '#adb5bd' : '#6c757d',
                            marginBottom: '0.5rem'
                            }}>
                            {game.plateforme} | {game.genre}
                            </p>
                            <div className="mt-auto d-flex justify-content-between align-items-center">
                            <span className="fw-bold" style={{ color: darkMode ? 'white' : 'black' }}>
                                TND{game.prix}
                            </span>
                            <span className={`badge ${game.disponibilite === 'In stock' ? 'bg-success' : 'bg-danger'}`}>
                                {game.disponibilite}
                            </span>
                            </div>
                        </div>
                        </div>
                    </div>
                    ))
                )}
                </div>

              {/* Pagination */}
           {totalPages > 1 && (
              <nav className="d-flex justify-content-center mt-4">
                <ul className="pagination">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button 
                      className="page-link" 
                      style={{
                        color: 'white',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        border: 'none'
                      }}
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    >
                      Previous
                    </button>
                  </li>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                      <button 
                        className="page-link" 
                        style={{
                          color: currentPage === page ? 'white' : 'white',
                          backgroundColor: currentPage === page ? '#dd163b' : 'rgba(255,255,255,0.2)',
                          border: 'none'
                        }}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button 
                      className="page-link" 
                      style={{
                        color: 'white',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        border: 'none'
                      }}
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;