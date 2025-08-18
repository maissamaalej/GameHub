import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../../api';
const StoreProductDetails = () => {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [relatedGames, setRelatedGames] = useState([]);
  const [rating, setRating] = useState(0);
 

  useEffect(() => {
    document.body.style.backgroundColor = '#171e22';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

  useEffect(() => {
    axios.get(`${API_URL}/api/jeux/${id}`)
      .then(response => {
        setGame(response.data);
        fetchRelatedGames(response.data.genre);
      })
      .catch(error => {
        console.error('Erreur lors de la récupération du jeu:', error);
      });
  }, [id]);

  const fetchRelatedGames = (genre) => {
    axios.get(`${API_URL}/api/jeux/genre/${genre}`)
      .then(res => {
        setRelatedGames(res.data.filter(g => g.id !== parseInt(id)));
      })
      .catch(err => console.error('Erreur related games:', err));
  };


 const handleAddToCart = () => {
const userIdStr = localStorage.getItem("userId");
console.log("userId from localStorage:", userIdStr);

if (!userIdStr) {
  alert("⚠️ Veuillez vous connecter avant d’ajouter au panier");
  return;
}

const userId = parseInt(userIdStr);
console.log("Parsed userId:", userId);
if (isNaN(userId)) {
  alert("⚠️ Identifiant utilisateur invalide");
  return;
}

 
  const token = localStorage.getItem("token"); 

  axios.post(
    `${API_URL}/api/panier/add?userId=${userId}&jeuId=${game.id}`,
    null,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )
  
  .then(() => {
    alert("✅ Jeu ajouté au panier !");
          window.dispatchEvent(new Event("cartUpdated"));

  })
  .catch((error) => {
    console.error("Erreur lors de l'ajout au panier :", error);
    if (error.response && error.response.data) {
      alert("❌ " + error.response.data);
    } else {
      alert("❌Product Out of stock");
    }
  });
};



  if (!game) return <div style={{ color: '#fff' }}>Chargement...</div>;

  return (
                <div className="col">
                    <div className="nk-gap"></div>
                    <div className="nk-gap"></div>
            <div style={{ textAlign: 'center' }}>
            <h2 className="nk-decorated-h-2" style={{ color: 'white' }}>
                {game.titre}
            </h2>
            </div>
            <div className="nk-gap"></div>
    <div style={{ padding: '40px', maxWidth: '1200px', margin: 'auto', color: '#fff' }}>
      
      {/* Image + infos du jeu */}
      <div style={{ display: 'flex', gap: '30px', marginBottom: '30px' }}>
        <img
          src={`${API_URL}${game.image}`}
          alt={game.nom}
          style={{ width:'300px',height:'453px',objectFit: 'cover', borderRadius: '10px' }}
        />
        <div>
          <h2 style={{ textTransform: 'uppercase' }}>{game.nom}</h2>
          <p style={{ color: '#ccc', lineHeight: '1.8' }}>{game.description}</p>
          <p><strong>Type :</strong> {game.genre}</p>
          <p><strong>Platform :</strong> {game.plateforme}</p>
          <p><strong>Price :</strong> TND {game.prix.toFixed(2)}</p>
            <p style={{ color: game.disponibilite === "In stock" ? "green" : "red" }}>
              <strong>Availability :</strong> {game.disponibilite}
            </p>



          <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
            <button
              onClick={handleAddToCart}
              style={{
                backgroundColor: '#e63946',
                color: '#fff',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              ADD TO CART
            </button>
          </div>
        </div>
      </div>

      {/* Vidéo */}
<div style={{ margin: '40px 0' }}>
  <h3>Gameplay / Trailer</h3>
  <div style={{ borderRadius: '10px', overflow: 'hidden', maxWidth: '100%', height: '500px' }}>
    <iframe
      width="100%"
      height="100%"
      src={game.videoUrl} // ← utiliser la vraie URL stockée
      title="Gameplay Video"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div>
</div>


      <div style={{ marginBottom: '40px' }}>
  <h3 style={{ color: '#fff', fontWeight: 'bold', marginBottom: '10px' }}>RATING</h3>
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <input
      type="number"
      min={0}
      max={5}
      step={1}
      value={rating}
      onChange={(e) => {
        let val = parseInt(e.target.value);
        if (isNaN(val)) val = 0;
        if (val < 0) val = 0;
        if (val > 5) val = 5;
        setRating(val);
      }}
      style={{
        width: '60px',
        height: '40px',
        fontSize: '18px',
        padding: '5px 10px',
        borderRadius: '6px',
        border: '1.5px solid #444',
        backgroundColor: '#222',
        color: '#fff',
        outline: 'none',
        transition: 'border-color 0.3s ease',
      }}
      onFocus={e => e.target.style.borderColor = '#e63946'}
      onBlur={e => e.target.style.borderColor = '#444'}
    />
    
  </div>
</div>


      {/* Jeux similaires */}
      <div>
        <h3>Related Games</h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {relatedGames.map(rel => (
            <div key={rel.id} style={{ width: '200px', background: '#222', padding: '10px', borderRadius: '8px' }}>
              <img
                src={`${API_URL}${rel.image}`}
                alt={rel.nom}
                style={{
                  width: '100%',
                  height: '150px',
                  objectFit: 'cover',
                  borderRadius: '5px'
                }}
              />
              <p style={{ color: '#fff', fontWeight: 'bold', marginTop: '10px' }}>{rel.nom}</p>
              <p style={{ color: '#ccc' }}>€ {rel.prix.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
    
  );
};

export default StoreProductDetails;
