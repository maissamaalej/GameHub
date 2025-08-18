import React, { useState } from "react";
import Sidebar from "../../Layers/Sidebar";
import { Card, Form, Button,Col,Row } from "react-bootstrap";
import { PersonCircle, MoonStars, Sun, Bell } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";
import API_URL from '../../api';

const AddProduct = () => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode(!darkMode);
  
  const [user] = useState(() => {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  });

  const [formData, setFormData] = useState({
  titre: "",
  description: "",
  prix: "",
  plateforme: "",
  genre: "",
  stock: "",
  image: null,
  video_url: ""
});
const handleFileChange = (e) => {
  setFormData({
    ...formData,
    image: e.target.files[0], // pour upload avec FormData
  });
};

const handleChange = (e) => {
  const { name, value, type, files } = e.target;
  setFormData({
    ...formData,
    [name]: type === "file" ? files[0] : value,
  });
};

const inputStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  borderColor: 'rgba(255, 255, 255, 0.3)',
  color: 'white'
};
const navigate = useNavigate();
const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.titre || !formData.description || !formData.prix || !formData.plateforme || !formData.genre || !formData.stock) {
    alert("❗ Veuillez remplir tous les champs obligatoires.");
    return;
  }

  if (isNaN(formData.prix) || formData.prix <= 0) {
    alert("❗ Le prix doit être un nombre positif.");
    return;
  }

  if (isNaN(formData.stock) || parseInt(formData.stock) <= 0) {
    alert("❗ Le stock doit être un entier positif.");
    return;
  }
  const formToSend = new FormData();
  Object.entries(formData).forEach(([key, value]) => {
    formToSend.append(key, value || ""); // pour éviter undefined
  });

  const token = localStorage.getItem("token");

  fetch(`${API_URL}/api/jeux/add`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`
      // Pas de 'Content-Type': fetch gère cela automatiquement avec FormData
    },
    body: formToSend,
  })
    .then((res) => {
      if (!res.ok) {
        return res.text().then(text => {
          throw new Error(`Erreur ${res.status}: ${text}`);
        });
      }
      return res.json();
    })
    .then((data) => {
      alert("✅ Jeu ajouté avec succès !");
      setFormData({
        titre: "",
        description: "",
        prix: "",
        plateforme: "",
        genre: "",
        stock: "",
        image: null,
        notes: "",
        disponibilite: "",
        video_url: "",
      });
      navigate("/admin/products");
    })
    .catch((err) => {
      console.error("❌ Erreur lors de l'ajout :", err.message);
      alert("Erreur lors de l'ajout du jeu. Détails dans la console.");
    });
};



<style>
  {`
    .custom-select option {
      color: black;
    }
  `}
</style>

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundImage: "url('/assets/images/bg-fixed-2.jpg')",
      backgroundSize: 'cover',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
    }}>
      <Sidebar darkMode={darkMode} />
      
      <div style={{ 
        flexGrow: 1, 
        padding: '2rem',
      }}>
        {/* Top Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          color: 'white'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {user?.image ? (
              <img
                src={`${API_URL}${user.image}`}
                alt="profil"
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  objectFit: 'cover',
                  border: '2px solid white'
                }}
              />
            ) : (
              <PersonCircle size={40} color="white" />
            )}
            <span style={{ 
              fontWeight: '600',
              fontSize: '1.2rem'
            }}>
              {user?.nom || 'Admin'}
            </span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Button
              variant={darkMode ? 'light' : 'dark'}
              onClick={toggleDarkMode}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                fontWeight: '500'
              }}
            >
              {darkMode ? <Sun /> : <MoonStars />}
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </Button>

            <div style={{ position: 'relative' }}>
              <Bell size={25} color="white" />
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: '#dd163b',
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
        </div>

        {/* Formulaire d'ajout */}
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h1 style={{
            color: 'white',
            marginBottom: '2rem',
            textAlign: 'center',
            fontWeight: 'bold'
          }}>
            Add a Game
          </h1>
          
          <Card style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <Card.Body>
            <Form onSubmit={handleSubmit}>
               <Form.Group className="mb-4">
  <Form.Label style={{ color: 'white', fontWeight: '500' }}>Title</Form.Label>
  <Form.Control
    type="text"
    name="titre"
    value={formData.titre}
    onChange={handleChange}
    style={inputStyle}
    required
  />
</Form.Group>

            <Form.Group className="mb-4">
            <Form.Label style={{ color: 'white', fontWeight: '500' }}>Description</Form.Label>
            <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
                style={inputStyle}
                required
            />
            </Form.Group>

                {/* Group Prix + Stock */}
                <Row>
                <Col>
                    <Form.Group className="mb-4">
                    <Form.Label style={{ color: 'white', fontWeight: '500' }}>Price</Form.Label>
                    <Form.Control
                        type="number"
                        name="prix"
                        value={formData.prix}
                        onChange={handleChange}
                        step="0.01"
                        style={inputStyle}
                        required
                    />
                    </Form.Group>
                </Col>
                <Col>
                    <Form.Group className="mb-4">
                    <Form.Label style={{ color: 'white', fontWeight: '500' }}>Stock</Form.Label>
                    <Form.Control
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        style={inputStyle}
                        required
                    />
                    </Form.Group>
                </Col>
                </Row>

                {/* Plateforme + Genre */}
                <Row>
                <Col>
                    <Form.Group className="mb-4">
                    <Form.Label style={{ color: 'white', fontWeight: '500' }}>Plateform</Form.Label>
                    <Form.Select
                        name="plateforme"
                        value={formData.plateforme}
                        onChange={handleChange}
                        style={inputStyle}
                        className="custom-select"

                        
                    >
                        <option style={{ color: 'black' }} value="">-- Sélectionner --</option>
                        <option style={{ color: 'black' }}>Nintendo Switch</option>
                        <option style={{ color: 'black' }}>PS5</option>
                        <option style={{ color: 'black' }}>Xbox</option>
                        <option style={{ color: 'black' }}>PS4</option>
                    </Form.Select>
                    </Form.Group>
                </Col>

            <Col>
                <Form.Group className="mb-4">
                <Form.Label style={{ color: 'white', fontWeight: '500' }}>Type</Form.Label>
                <Form.Select
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    style={inputStyle}
                    className="custom-select"
                >
                    <option style={{ color: 'black' }} value="">-- Sélectionner --</option>
                    <option style={{ color: 'black' }}>Action</option>
                    <option style={{ color: 'black' }}>Adventure</option>
                    <option style={{ color: 'black' }}>RPG</option>
                    <option style={{ color: 'black' }}>Racing</option>
                    <option style={{ color: 'black' }}>Platformer</option>
                    <option style={{ color: 'black' }}>Shooter</option>
                    <option style={{ color: 'black' }} >Survival-Horror</option>
                    <option style={{ color: 'black' }}>BattleRoyale</option>
                    <option style={{ color: 'black' }}>Fighting</option>
                    <option style={{ color: 'black' }}>Rhythm</option>
                </Form.Select>
                </Form.Group>
            </Col>
            </Row>
                <Form.Group className="mb-4">
                <Form.Label style={{ color: 'white', fontWeight: '500' }}>Vidéo (URL)</Form.Label>
                <Form.Control
                    type="url"
                    name="video_url"
                    value={formData.video_url}
                    onChange={handleChange}
                    placeholder="https://youtube.com/..."
                    style={inputStyle}
                    required
                />
                </Form.Group>

                {/* Nouveau champ image */}
                <Form.Group className="mb-4">
                <Form.Label style={{ color: 'white', fontWeight: '500' }}>Image</Form.Label>
                <Form.Control
                    type="file"
                    name="image"
                    onChange={handleFileChange} // à définir dans votre composant
                    style={inputStyle}
                    required
                />
                </Form.Group>


                <div className="text-center mt-4">
                  <Button 
                    variant="primary" 
                    type="submit"
                    style={{
                      backgroundColor: '#dd163b',
                      borderColor: '#dd163b',
                      padding: '0.5rem 2rem',
                      fontWeight: '500'
                    }}
                  >
                    Ajouter le jeu
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>);};
export default AddProduct;