import React, { useState, useEffect } from "react";
import Sidebar from "../../Layers/Sidebar";
import { Card, Table, Button, Badge, ListGroup, Row, Col } from "react-bootstrap";
import { PersonCircle, MoonStars, Sun, Bell, ArrowLeft } from "react-bootstrap-icons";
import { useNavigate, useParams } from "react-router-dom";
import API_URL from '../../api';
const OrderDetails = () => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode(!darkMode);
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const [user] = useState(() => {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_URL}/api/commande/details/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement");
        return res.json();
      })
      .then((data) => {
        setOrder(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setLoading(false);
      });
  }, [orderId]);

  const formatDate = (dateString) => {
    if (!dateString) return "Date inconnue";
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "En attente": return "warning";
      case "Expédié": return "primary";
      case "Livré": return "success";
      case "Annulé": return "danger";
      default: return "secondary";
    }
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
            <Button
              variant="outline-light"
              onClick={() => navigate(-1)}
              style={{ marginRight: "1rem" }}
            >
              <ArrowLeft /> Retour
            </Button>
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

        {/* Détails de la commande */}
        <div>
          <h1
            style={{
              color: "white",
              marginBottom: "2rem",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            Order Details
          </h1>

          {loading ? (
            <div className="text-center text-white">Chargement en cours...</div>
          ) : !order ? (
            <div className="text-center text-white">Commande introuvable</div>
          ) : (
            <Row>
              <Col md={8}>
                <Card
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    marginBottom: "2rem",
                  }}
                >
                  <Card.Header style={{ color: "white", fontWeight: "500" }}>
                    Games Ordered
                  </Card.Header>
                  <Card.Body>
                    <Table striped bordered hover variant={darkMode ? "dark" : "light"}>
                      <thead>
                        <tr>
                          <th>Image</th>
                          <th>Product</th>
                          <th>Unit Price</th>
                          <th>Quantity</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {order.lignes?.map((item, index) => (
                          <tr key={index}>
                             <td>
                            {item.idJeu?.image ? (
                            <img
                                src={`${API_URL}${item.idJeu.image}`}
                                alt={item.idJeu.titre}
                                style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" }}
                            />
                            ) : (
                            "Pas d'image"
                            )}
                        </td>
                            <td>{item.idJeu.titre || "Produit inconnu"}</td>
                            <td>{item.idJeu.prix?.toFixed(2)} TND</td>
                            <td>{item.quantite}</td>
                            <td>{(item.idJeu.prix * item.quantite)?.toFixed(2)} TND</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={4}>
                <Card
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <Card.Header style={{ color: "white", fontWeight: "500" }}>
                    Informations client
                  </Card.Header>
                  <Card.Body>
                    <ListGroup variant="flush">
                    <ListGroup.Item style={{ backgroundColor: "transparent", color: "white" }}>
                        <strong>Nom:</strong> {order.user?.nom || "Non spécifié"}
                        </ListGroup.Item>

                        <ListGroup.Item style={{ backgroundColor: "transparent", color: "white" }}>
                        <strong>Email:</strong> {order.user?.email || "Non spécifié"}
                        </ListGroup.Item>

                        <ListGroup.Item style={{ backgroundColor: "transparent", color: "white" }}>
                        <strong>Adresse:</strong> {order.user?.adresse || "Non spécifiée"}
                        </ListGroup.Item>

                    </ListGroup>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
