import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, 
  faUserEdit,
  faShoppingCart,
  faRightFromBracket,
  faRss,
  faTimes,
  faTrash,
  faPlus,
  faMinus
} from '@fortawesome/free-solid-svg-icons';
import { 
  faTwitch, 
  faSteam, 
  faFacebook, 
  faTwitter, 
  faPinterest,
  faGooglePlus
} from '@fortawesome/free-brands-svg-icons';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import API_URL from '../api';
const isAuthenticated = !!localStorage.getItem('token');

const HeaderComponent = ({ showProfile = false, showLogout = false, showLogin = false }) => {
  const [showSearchModal] = useState(false);
  const navigate = useNavigate();
  const [logoutMessage, setLogoutMessage] = useState('');
  const [cartLines, setCartLines] = useState([]);
  const [showCartSlider, setShowCartSlider] = useState(false);
const [successMessage, setSuccessMessage] = useState("");
const location = useLocation();
  const [quantityError, setQuantityError] = useState(""); 

  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');
  const handlePlaceOrder = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${API_URL}/api/commande/add/${userId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log("Commande créée :", response.data);


      setSuccessMessage(" Order placed successfully !");


      setTimeout(() => {
        setSuccessMessage(""); 
        navigate("/Commande");
      }, 3000);

    } catch (error) {
      console.error("Erreur lors de la création de la commande :", error);
    }
  };



  const fetchCart = () => {
    if (token && userId) {
      axios.get(`${API_URL}/api/panier/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setCartLines(res.data))
      .catch(err => {
        console.error("Erreur récupération panier :", err);
        setCartLines([]);
      });
    }
  };

  useEffect(() => {
    fetchCart();
    window.addEventListener('cartUpdated', fetchCart);
    return () => {
      window.removeEventListener('cartUpdated', fetchCart);
    };
  }, [token, userId]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setLogoutMessage('Déconnexion... redirection dans 3 secondes');
    setTimeout(() => {
      setLogoutMessage('');
      navigate('/login');
    }, 3000);
  };

  const toggleCartSlider = () => {
    setShowCartSlider(prev => !prev);
  };

  const calculateTotal = () => {
    return cartLines.reduce((total, ligne) => total + (ligne.prix * ligne.quantite), 0);
  };

  const removeFromCart = (ligneId) => {
   axios.delete(`${API_URL}/api/ligne-panier/${ligneId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      window.dispatchEvent(new Event('cartUpdated'));
    })
    .catch(err => console.error("Erreur suppression du panier :", err));
  };

   const updateQuantity = (ligneId, newQuantity) => {
  if (newQuantity < 1) return;

  axios.put(`${API_URL}/api/ligne-panier/${ligneId}`, 
    { quantite: newQuantity },
    { headers: { Authorization: `Bearer ${token}` } }
  )
  .then(() => {
    setQuantityError(prev => {
      const newErrors = { ...prev };
      delete newErrors[ligneId];  // clear error on success for this ligne
      return newErrors;
    });
    window.dispatchEvent(new Event('cartUpdated'));
  })
  .catch(err => {
    console.error("Erreur mise à jour quantité :", err);
    if (err.response && err.response.status === 400 && err.response.data) {
      setQuantityError(prev => ({
        ...prev,
        [ligneId]: err.response.data  // message d’erreur spécifique à cette ligne
      }));
    } else {
      setQuantityError(prev => ({
        ...prev,
        [ligneId]: "Erreur inconnue lors de la mise à jour de la quantité."
      }));
    }
  });
};


  return (
  
    <header className="nk-header nk-header-opaque">
      {logoutMessage && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '12px',
          textAlign: 'center',
          fontWeight: 'bold',
          borderBottom: '2px solid #f5c6cb',
        }}>
          {logoutMessage}
        </div>
      )}
      
      <div className="nk-contacts-top">
        <div className="container">
          <div className="nk-contacts-left">
            <ul className="nk-social-links">
              <li><a className="nk-social-rss" href="#"><FontAwesomeIcon icon={faRss} /></a></li>
              <li><a className="nk-social-twitch" href="#"><FontAwesomeIcon icon={faTwitch} /></a></li>
              <li><a className="nk-social-steam" href="#"><FontAwesomeIcon icon={faSteam} /></a></li>
              <li><a className="nk-social-facebook" href="#"><FontAwesomeIcon icon={faFacebook} /></a></li>
              <li><a className="nk-social-google-plus" href="#"><FontAwesomeIcon icon={faGooglePlus} /></a></li>
              <li><a className="nk-social-twitter" href="#"><FontAwesomeIcon icon={faTwitter} /></a></li>
              <li><a className="nk-social-pinterest" href="#"><FontAwesomeIcon icon={faPinterest} /></a></li>
            </ul>
          </div>
          <div className="nk-contacts-right">
            <ul className="nk-contacts-icons" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              {showProfile && (
                <li>
                  <Link to="/profile/edit" title="Edit Profil">
                    <FontAwesomeIcon icon={faUserEdit} />
                  </Link>
                </li>
              )}

              {showLogin && (
                <li>
                  <Link to="/login" title="Login">
                    <FontAwesomeIcon icon={faUser} />
                  </Link>
                </li>
              )}

              {showLogout && (
                <li>
                  <button 
                    onClick={handleLogout} 
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: 'inherit', 
                      cursor: 'pointer' 
                    }} 
                    title="Logout"
                  >
                    <FontAwesomeIcon icon={faRightFromBracket} />
                  </button>
                </li>
              )}

              {location.pathname !== '/Commande' && (
  <li style={{ position: 'relative' }}>
    <span 
      className="nk-cart-toggle" 
      onClick={toggleCartSlider} 
      style={{ 
        cursor: 'pointer', 
        position: 'relative',
        transition: 'transform 0.2s'
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      title="Voir le panier"
    >
      <FontAwesomeIcon icon={faShoppingCart} size="lg" />
      {cartLines.length > 0 && (
        <span className="nk-badge" style={{
          position: 'absolute',
          top: '-10px',
          right: '-10px',
          backgroundColor: '#e63946',
          color: 'white',
          borderRadius: '50%',
          width: '22px',
          height: '22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.8rem',
          fontWeight: 'bold'
        }}>
          {cartLines.reduce((total, item) => total + item.quantite, 0)}
        </span>
      )}
    </span>

                {showCartSlider && (
                  <div style={{
                    position: 'fixed',
                    top: '0',
                    right: '0',
                    width: '420px',
                    height: '100vh',
                    backgroundColor: 'white',
                    borderLeft: '1px solid #ddd',
                    boxShadow: '-5px 0 15px rgba(0,0,0,0.1)',
                    zIndex: 10000,
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '25px',
                    overflowY: 'auto',
                    animation: 'slideIn 0.3s ease-out'
                  }}>
                    <style>
                      {`
                        @keyframes slideIn {
                          from { transform: translateX(100%); }
                          to { transform: translateX(0); }
                        }
                      `}
                    </style>
                    
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '25px',
                      borderBottom: '1px solid #eee',
                      paddingBottom: '15px'
                    }}>
                      <h3 style={{ 
                        margin: 0, 
                        color: '#2b2d42',
                        fontSize: '1.5rem',
                        fontWeight: '600'
                      }}>
                        Your Cart
                      </h3>
                      <button 
                        onClick={toggleCartSlider}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '1.3rem',
                          color: '#6c757d',
                          transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(90deg)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(0deg)'}
                      >
                        <FontAwesomeIcon icon={faTimes} />
                      </button>
                    </div>
                    
                    {cartLines.length === 0 ? (
                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexGrow: 1,
                        color: '#6c757d',
                        textAlign: 'center'
                      }}>
                        <FontAwesomeIcon 
                          icon={faShoppingCart} 
                          size="3x" 
                          style={{ 
                            opacity: 0.2, 
                            marginBottom: '20px',
                            color: '#2b2d42'
                          }} 
                        />
                        <p style={{ 
                          fontSize: '1.1rem',
                          marginBottom: '25px'
                        }}>
                           Your Cart is Empty
                        </p>
                        <button
                          onClick={toggleCartSlider}
                          style={{
                            padding: '12px 25px',
                            backgroundColor: '#2b2d42',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            fontWeight: '500',
                            transition: 'all 0.3s'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#e63946';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#2b2d42';
                            e.currentTarget.style.transform = 'translateY(0)';
                          }}
                        >
                          Discover Our Products
                        </button>
                      </div>
                    ) : (
                      <>
                        <ul style={{ 
                          listStyle: 'none', 
                          padding: 0, 
                          margin: 0,
                          flexGrow: 1
                        }}>
                          {cartLines.map((ligne, index) => (
                            <li 
                              key={index} 
                              style={{ 
                                display: 'flex',
                                gap: '20px',
                                padding: '20px 0',
                                borderBottom: '1px solid #eee',
                                position: 'relative',
                                transition: 'background-color 0.2s'
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                              <img 
                                src={ligne.image || '/assets/images/default-game.jpg'} 
                                alt={ligne.titreJeu} 
                                style={{ 
                                  width: '90px', 
                                  height: '90px',
                                  objectFit: 'cover',
                                  borderRadius: '8px',
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                                }} 
                              />
                              <div style={{ flexGrow: 1 }}>
                                <strong style={{ 
                                  display: 'block', 
                                  marginBottom: '8px', 
                                  color: '#2b2d42',
                                  fontSize: '1.1rem'
                                }}>
                                  {ligne.titreJeu || 'Jeu inconnu'}
                                </strong>
                                <div style={{ 
                                  color: '#6c757d', 
                                  fontSize: '0.95rem',
                                  marginBottom: '12px'
                                }}>
                                  <span>Unit Price: {ligne.prix.toFixed(2)} TND</span>
                                </div>
                                <div style={{ 
                                  display: 'flex', 
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  flexWrap: 'wrap',
                                  gap: '10px'
                                }}>
                                 <div style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '12px',
                                      backgroundColor: '#f1f3f5',
                                      borderRadius: '25px',
                                      padding: '6px 12px'
                                    }}>
                                      {/* Bouton - */}
                                      <button 
                                        onClick={() => updateQuantity(ligne.id, ligne.quantite - 1)}
                                        style={{
                                          background: 'none',
                                          border: 'none',
                                          width: '28px',
                                          height: '28px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          cursor: 'pointer',
                                          borderRadius: '50%',
                                          transition: 'all 0.2s',
                                          color: '#6c757d'
                                        }}
                                        onMouseEnter={(e) => {
                                          e.currentTarget.style.backgroundColor = '#dee2e6';
                                          e.currentTarget.style.color = '#e63946';
                                        }}
                                        onMouseLeave={(e) => {
                                          e.currentTarget.style.backgroundColor = 'transparent';
                                          e.currentTarget.style.color = '#6c757d';
                                        }}
                                      >
                                        <FontAwesomeIcon icon={faMinus} size="xs" />
                                      </button>
                                    <span style={{ 
                                      fontWeight: 'bold',
                                      minWidth: '25px',
                                      textAlign: 'center',
                                      color: '#2b2d42'
                                    }}>
                                      {ligne.quantite}
                                    </span>
                                    <button 
                                  onClick={() => updateQuantity(ligne.id, ligne.quantite + 1)}
                                  style={{
                                    background: 'none',
                                    border: 'none',
                                    width: '28px',
                                    height: '28px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    borderRadius: '50%',
                                    transition: 'all 0.2s',
                                    color: '#6c757d'
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#dee2e6';
                                    e.currentTarget.style.color = '#2a9d8f';
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent';
                                    e.currentTarget.style.color = '#6c757d';
                                  }}
                                >
                                  <FontAwesomeIcon icon={faPlus} size="xs" />
                                </button>
                                  </div>
                                  {quantityError[ligne.id] && (
                                  <p style={{ color: 'red', marginTop: '5px', fontSize: '0.85rem' }}>
                                    {quantityError[ligne.id]}
                                  </p>
                                )}
                                  <div>
                                    <span style={{ 
                                      color: '#2b2d42',
                                      fontWeight: 'bold',
                                      fontSize: '1.05rem'
                                    }}>
                                      Total: {(ligne.prix * ligne.quantite).toFixed(2)} TND
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <button
                                onClick={() => removeFromCart(ligne.id)}
                                style={{
                                  position: 'absolute',
                                  top: '20px',
                                  right: '0',
                                  background: 'none',
                                  border: 'none',
                                  color: '#6c757d',
                                  cursor: 'pointer',
                                  fontSize: '1.1rem',
                                  transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.color = '#e63946';
                                  e.currentTarget.style.transform = 'scale(1.2)';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.color = '#6c757d';
                                  e.currentTarget.style.transform = 'scale(1)';
                                }}
                                title="Supprimer"
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            </li>
                          ))}
                        </ul>
                        
                        <div style={{
                          marginTop: '25px',
                          paddingTop: '20px',
                          borderTop: '1px solid #eee'
                        }}>
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '12px'
                          }}>
                            <span style={{ 
                              color: '#6c757d',
                              fontSize: '1rem'
                            }}>
                              Subtotal:
                            </span>
                            <span style={{ 
                              fontWeight: 'bold',
                              color: '#2b2d42'
                            }}>
                              {calculateTotal().toFixed(2)} TND
                            </span>
                          </div>
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '20px'
                          }}>
                            <span style={{ 
                              color: '#6c757d',
                              fontSize: '1rem'
                            }}>
                              Livraison:
                            </span>
                            <span style={{ 
                              fontWeight: 'bold',
                              color: '#2b2d42'
                            }}>
                              Gratuite
                            </span>
                          </div>
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontWeight: 'bold',
                            fontSize: '1.2rem',
                            marginBottom: '25px',
                            color: '#2b2d42',
                            paddingTop: '10px',
                            borderTop: '1px solid #eee'
                          }}>
                            <span>Total:</span>
                            <span>{calculateTotal().toFixed(2)} TND</span>
                          </div>
                          
                          <button
                            style={{
                              width: '100%',
                              padding: '16px',
                              backgroundColor: '#2b2d42',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '1.1rem',
                              fontWeight: '600',
                              transition: 'all 0.3s',
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              gap: '12px'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = '#e63946';
                              e.currentTarget.style.transform = 'translateY(-3px)';
                              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = '#2b2d42';
                              e.currentTarget.style.transform = 'translateY(0)';
                              e.currentTarget.style.boxShadow = 'none';
                            }}
                            onClick={handlePlaceOrder}
                          >
                            <FontAwesomeIcon icon={faShoppingCart} />
                            Place Order
                          </button>
                          {successMessage && (
        <div style={{
          marginTop: '20px',
          backgroundColor: '#d4edda',
          color: '#155724',
          border: '1px solid #c3e6cb',
          padding: '12px',
          borderRadius: '6px',
          textAlign: 'center',
          fontWeight: 'bold',
        }}>
          {successMessage}
          </div>
          )}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <nav className="nk-navbar nk-navbar-top nk-navbar-sticky nk-navbar-autohide">
        <div className="container">
          <div className="nk-nav-table">
            <Link to="/" className="nk-nav-logo">
              <img src="/assets/images/gameH.png" alt="GameHub" width="110" />
            </Link>
            
            <ul className="nk-nav nk-nav-right">
              <li>
                <Link to={isAuthenticated ? "/home2" : "/"}>Home+</Link>
              </li>
              <li>
                <Link to={isAuthenticated ? "/store" : "/"}>Our Store+</Link>
              </li>
              <li>
                <Link to={isAuthenticated ? "/blogs" : "/"}>Blogs+</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {showSearchModal && (
        <div className="modal-backdrop" style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999
        }}>
          <div className="modal" style={{
            background: '#fff',
            padding: '2rem',
            borderRadius: '8px',
            minWidth: '300px',
            position: 'relative'
          }}>
          </div>
        </div>
      )}
    </header>
  );
};

export default HeaderComponent;