import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API_URL from '../../api';
const OurStore = () => {
  const [games, setGames] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    platform: [],
    price: [],
    availability: [],
    genre: [],
    rating: [],
  });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  const [recommendedGames, setRecommendedGames] = useState([]);

  useEffect(() => {
    document.body.style.backgroundColor = '#171e22';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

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

  const filteredGames = games
    .filter(game => game.titre?.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(game => {
      if (filters.platform.length && !filters.platform.includes(game.plateforme)) return false;
      if (filters.genre.length && !filters.genre.includes(game.genre)) return false;
      if (filters.availability.length && !filters.availability.includes(game.disponibilite)) return false;
      if (filters.rating.length && game.notes < parseInt(filters.rating[0])) return false;
      if (filters.price.length) {
        const priceCheck = filters.price.some(priceRange => {
          if (priceRange === '< TND20') return game.prix <20;
          if (priceRange === 'TND20-TND70') return game.prix >=20 && game.prix <=70;
          if (priceRange === '> TND70') return game.prix >70;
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

  // Generate recommended games based on filters (simulate AI suggestion)
  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;
const token = localStorage.getItem("token"); // ou autre clé où tu stockes le JWT

    fetch(`${API_URL}/api/Rec/recommend/${userId}`, {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
      .then(response => {
        if (!response.ok) {
          throw new Error("HTTP error! status: " + response.status);
        }
        return response.json();
      })
      .then(data => {
        setRecommendedGames(data);
      })
      .catch(err => {
        console.error("Erreur recommandation :", err);
      });
  }, []);

  return (
    <div className="nk-main">
      <div className="nk-gap-1"></div>
      <div className="container">
        <ul className="nk-breadcrumbs" style={{ color: 'white' }}>
          <li><Link to="/">Home</Link></li>
          <li><span className="fa fa-angle-right"></span></li>
          <li><span>Store</span></li>
        </ul>
        <div className="nk-gap-1"></div>

        <div className="row">
          <div className="col-lg-3 mb-4">
            <div style={{ backgroundColor: '#1f262b', color: 'white', padding: '20px', borderRadius: '8px' }}>
              <h4>Filters</h4>
              {['Platform', 'Price', 'Availability', 'Genre', 'Rating'].map((filter, i) => (
                <div className="mb-3" key={i}>
                  <h6>{filter}</h6>
                  {(() => {
                    const options = {
                      Platform: ['Nintendo Switch', 'PS5', 'Xbox', 'PS4'],
                      Price: ['< TND20', 'TND20-TND70', '> TND70'],
                      Availability: ['en stock', 'rupture'],
                      Genre: ['Action', 'Adventure', 'RPG', 'Racing', 'Platformer', 'Shooter', 'Survival-Horror', 'BattleRoyale', 'Fighting', 'Rhythm'],
                      Rating: ['1', '2', '3', '4']
                    }[filter];
                    return options.map(opt => (
                      <div key={opt}>
                        <input
                          type="checkbox"
                          id={`${filter}-${opt}`}
                          checked={filters[filter.toLowerCase()].includes(opt)}
                          onChange={() => handleCheckbox(filter.toLowerCase(), opt)}
                        />
                        <label htmlFor={`${filter}-${opt}`} className="ml-2">
                          {filter === 'Rating' ? `${opt}+ stars` : opt}
                        </label>
                      </div>
                    ));
                  })()}
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-9">
            <h3 className="nk-decorated-h-2" style={{ color: 'white' }}>
              <span><span className="text-main-1">Featured</span> Games</span>
            </h3>
            <div className="nk-gap"></div>
            <div className="row mb-4">
              <div className="col-md-8">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search featured games..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="row vertical-gap">
              {paginatedGames.length === 0 ? (
                <div style={{ color: 'white', marginTop: '30px' }}>No games found.</div>
              ) : (
                paginatedGames.map((game, idx) => (
                  <div key={idx} className="col-lg-3 col-md-6 mb-4">
                    <div style={{
                      display: 'flex', flexDirection: 'column',
                      alignItems: 'center', textAlign: 'center', width: '100%', height: '100%'
                    }}>
                      <Link to={`/store-product/${game.id}`}>
                        <img
                          src={game.image || '/assets/images/placeholder-md.jpg'}
                          alt={game.titre}
                          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                        />
                      </Link>
                      <h3 style={{ color: 'white', margin: '8px 0' }}>
                        <Link to={`/store-product/${game.id}`} style={{ color: 'white', textDecoration: 'none' }}>
                          {game.titre}
                        </Link>
                      </h3>
                      <div style={{ color: 'white', margin: '8px 0' }}>TND {game.prix}</div>
                      <Link
                        to={`/store-product/${game.id}`}
                        style={{
                          marginTop: 'auto', backgroundColor: '#333', color: 'white',
                          padding: '5px 10px', borderRadius: '5px', textDecoration: 'none',
                        }}
                      >
                        More Details
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  style={{
                    backgroundColor: '#333', color: 'white', padding: '5px 10px',
                    marginRight: '10px', border: 'none', borderRadius: '5px',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
                  }}
                >
                  Previous
                </button>
                <span style={{ color: 'white', margin: '0 10px' }}>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  style={{
                    backgroundColor: '#333', color: 'white', padding: '5px 10px',
                    marginLeft: '10px', border: 'none', borderRadius: '5px',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
                  }}
                >
                  Next
                </button>
              </div>
            )}
            {/* Recommended Games */}
      {recommendedGames.length > 0 && (
        <>
          <div className="nk-gap-2"></div>
          <h3 style={{ color: 'white' }}>Recommended Games</h3>
          <div className="row vertical-gap">
            {recommendedGames.map((game, idx) => (
              <div key={idx} className="col-lg-3 col-md-6 mb-4">
                <div style={{
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', textAlign: 'center', width: '100%', height: '100%'
                }}>
                  <Link to={`/store-product/${game.id}`}>
                    <img
                      src={game.image || '/assets/images/placeholder-md.jpg'}
                      alt={game.titre}
                      style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                    />
                  </Link>
                  <h4 style={{ color: 'white', margin: '8px 0' }}>
                    <Link to={`/store-product/${game.id}`} style={{ color: 'white', textDecoration: 'none' }}>
                      {game.titre}
                    </Link>
                  </h4>
                  <div style={{ color: 'white', margin: '8px 0' }}>TND {game.prix}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

            <div className="nk-gap-3"></div>
          </div>
        </div>

        <div className="nk-gap-2"></div>
      </div>
    </div>
  );
};

export default OurStore;
