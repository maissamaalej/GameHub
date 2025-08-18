import React, { useState, useEffect } from "react";
import Sidebar from "../../Layers/Sidebar";
import { Card, Form, Button, Col, Row } from "react-bootstrap";
import { PersonCircle, MoonStars, Sun, Bell } from "react-bootstrap-icons";
import { useNavigate, useParams } from "react-router-dom";
import API_URL from '../../api';
const EditProduct = () => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  const { id } = useParams(); // récupérer l'id du jeu à éditer
  const navigate = useNavigate();

  const [user] = useState(() => {
    const userData = localStorage.getItem("user");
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
    videoUrl: "",  // correspond au backend (attention au nom)
    disponibilite: "In stock",
  });

  // Pour afficher l'image actuelle (si existante)
  const [currentImageUrl, setCurrentImageUrl] = useState(null);

  // Charger les données du jeu au montage
  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_URL}/api/jeux/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement");
        return res.json();
      })
      .then((data) => {
        setFormData({
          titre: data.titre || "",
          description: data.description || "",
          prix: data.prix || "",
          plateforme: data.plateforme || "",
          genre: data.genre || "",
          stock: data.stock || "",
          disponibilite: data.disponibilite || "In stock",
          videoUrl: data.videoUrl || "",
          image: null,
        });
        if (data.image) {
          setCurrentImageUrl(`${API_URL}${data.image}`);
        }
      })
      .catch((err) => {
        alert("Erreur lors du chargement du jeu.");
        console.error(err);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation simple
    if (
      !formData.titre ||
      !formData.description ||
      !formData.prix ||
      !formData.plateforme ||
      !formData.genre ||
      !formData.stock
    ) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    if (isNaN(formData.prix) || formData.prix <= 0) {
      alert("Le prix doit être un nombre positif.");
      return;
    }

    if (isNaN(formData.stock) || parseInt(formData.stock) < 0) {
      alert("Le stock doit être un entier positif.");
      return;
    }

    const formToSend = new FormData();
    formToSend.append("titre", formData.titre);
    formToSend.append("description", formData.description);
    formToSend.append("prix", formData.prix);
    formToSend.append("plateforme", formData.plateforme);
    formToSend.append("genre", formData.genre);
    formToSend.append("stock", formData.stock);
    formToSend.append("disponibilite", formData.disponibilite);
    formToSend.append("video_url", formData.videoUrl);


    // Ajouter l'image seulement si modifiée
    if (formData.image) {
      formToSend.append("image", formData.image);
    }

    const token = localStorage.getItem("token");

    fetch(`${API_URL}/api/jeux/update/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formToSend,
    })
      .then((res) => {
        if (!res.ok) {
          return res.text().then((text) => {
            throw new Error(`Erreur ${res.status}: ${text}`);
          });
        }
        return res.json();
      })
      .then(() => {
        alert("Jeu mis à jour avec succès !");
        navigate("/admin/products");
      })
      .catch((err) => {
        console.error("Erreur lors de la mise à jour :", err.message);
        alert("Erreur lors de la mise à jour. Voir console.");
      });
  };

  const inputStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderColor: "rgba(255, 255, 255, 0.3)",
    color: "white",
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundImage: "url('/assets/images/bg-fixed-2.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <Sidebar darkMode={darkMode} />

      <div
        style={{
          flexGrow: 1,
          padding: "2rem",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
            color: "white",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            {user?.image ? (
              <img
                src={`${API_URL}${user.image}`}
                alt="profil"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid white",
                }}
              />
            ) : (
              <PersonCircle size={40} color="white" />
            )}
            <span
              style={{
                fontWeight: "600",
                fontSize: "1.2rem",
              }}
            >
              {user?.nom || "Admin"}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <Button
              variant={darkMode ? "light" : "dark"}
              onClick={toggleDarkMode}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontWeight: "500",
              }}
            >
              {darkMode ? <Sun /> : <MoonStars />}
              {darkMode ? "Light Mode" : "Dark Mode"}
            </Button>

            <div style={{ position: "relative" }}>
              <Bell size={25} color="white" />
              <span
                style={{
                  position: "absolute",
                  top: "-5px",
                  right: "-5px",
                  background: "#dd163b",
                  color: "white",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "700",
                }}
              >
                0
              </span>
            </div>
          </div>
        </div>

        {/* Formulaire d'édition */}
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          <h1
            style={{
              color: "white",
              marginBottom: "2rem",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            Edit Game
          </h1>

          <Card
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label style={{ color: "white", fontWeight: "500" }}>Title</Form.Label>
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
                  <Form.Label style={{ color: "white", fontWeight: "500" }}>Description</Form.Label>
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

                <Row>
                  <Col>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ color: "white", fontWeight: "500" }}>Price</Form.Label>
                      <Form.Control
                        type="number"
                        step="0.01"
                        name="prix"
                        value={formData.prix}
                        onChange={handleChange}
                        style={inputStyle}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ color: "white", fontWeight: "500" }}>Stock</Form.Label>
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

                <Row>
                  <Col>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ color: "white", fontWeight: "500" }}>Plateform</Form.Label>
                      <Form.Select
                        name="plateforme"
                        value={formData.plateforme}
                        onChange={handleChange}
                        style={inputStyle}
                        required
                      >
                        <option value="">-- Sélectionner --</option>
                        <option value="Nintendo Switch">Nintendo Switch</option>
                        <option value="PS5">PS5</option>
                        <option value="Xbox">Xbox</option>
                        <option value="PS4">PS4</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ color: "white", fontWeight: "500" }}>Type</Form.Label>
                      <Form.Select
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                        style={inputStyle}
                        required
                      >
                        <option value="">-- Sélectionner --</option>
                        <option value="Action">Action</option>
                        <option value="Adventure">Adventure</option>
                        <option value="RPG">RPG</option>
                        <option value="Racing">Racing</option>
                        <option value="Platformer">Platformer</option>
                        <option value="Shooter">Shooter</option>
                        <option value="Survival-Horror">Survival-Horror</option>
                        <option value="BattleRoyale">BattleRoyale</option>
                        <option value="Fighting">Fighting</option>
                        <option value="Rhythm">Rhythm</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label style={{ color: "white", fontWeight: "500" }}>Availability</Form.Label>
                  <Form.Select
                    name="disponibilite"
                    value={formData.disponibilite}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                  >
                    <option value="In stock">In stock</option>
                    <option value="Out of stock">Out of stock</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label style={{ color: "white", fontWeight: "500" }}>Vidéo (URL)</Form.Label>
                  <Form.Control
                    type="url"
                    name="videoUrl"
                    value={formData.videoUrl}
                    onChange={handleChange}
                    placeholder="https://youtube.com/..."
                    style={inputStyle}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label style={{ color: "white", fontWeight: "500" }}>Image actuelle</Form.Label>
                  {currentImageUrl ? (
  <div>
    <img
      src={currentImageUrl}
      alt="jeu actuel"
      style={{ maxWidth: "100%", maxHeight: "200px", marginBottom: "10px" }}
    />
  </div>
) : (
  <p style={{ color: "white" }}>THERE IS NO IMAGE </p>
)}

                  <Form.Control
                    type="file"
                    name="image"
                    onChange={handleChange}
                    style={inputStyle}
                    accept="image/*"
                  />
                </Form.Group>

                <div className="text-center mt-4">
                  <Button
                    variant="primary"
                    type="submit"
                    style={{
                      backgroundColor: "#dd163b",
                      borderColor: "#dd163b",
                      padding: "0.5rem 2rem",
                      fontWeight: "500",
                    }}
                  >
                    Save changes
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EditProduct;
