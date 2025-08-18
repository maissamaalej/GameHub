import React, { useState, useEffect } from "react";
import Sidebar from "../../Layers/Sidebar";
import { Card, Table, Button, Badge, Form, InputGroup, Pagination,Row,Col } from "react-bootstrap";
import { PersonCircle, MoonStars, Sun, Bell, Search } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";
import API_URL from '../../api';
const OrdersList = () => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode(!darkMode);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 12;

  const [user] = useState(() => {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_URL}/api/commande/list`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement");
        return res.json();
      })
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setLoading(false);
      });
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "EN_COURS":
        return "primary";
      case "PAYE":
        return "success";
    
      default:
        return "secondary";
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  const viewOrderDetails = (orderId) => {
    navigate(`/admin/orders/${orderId}`);
  };

 
const filteredOrders = orders.filter(order => {
  const matchesSearch = (
    (order.idUser?.nom?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (order.idUser?.prenom?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    order.id.toString().includes(searchTerm)
  );
  const matchesStatus = !statusFilter || order.etatCommande === statusFilter;
  return matchesSearch && matchesStatus;
});

  // Pagination
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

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

        {/* Filtres */}
        <Card className="mb-4" style={{
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
        }}>
          <Card.Body>
            <Row>
              <Col md={6}>
                <InputGroup>
                  <InputGroup.Text style={{ backgroundColor: "transparent", color: "white" }}>
                    <Search />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Rechercher par client ou ID..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    style={inputStyle}
                  />
                </InputGroup>
              </Col>
              <Col md={6}>
                <InputGroup>
                  <InputGroup.Text style={{ backgroundColor: "transparent", color: "white" }}>
                    Statut
                  </InputGroup.Text>
                  <Form.Select
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    style={inputStyle}
                  >
                    <option value="">Order Status</option>
                    <option value="EN_COURS">In progress</option>
                    <option value="PAYE">Paid</option>
                  </Form.Select>
                </InputGroup>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <div>
          <h1
            style={{
              color: "white",
              marginBottom: "2rem",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            List of Orders ({filteredOrders.length})
          </h1>

          <Card
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <Card.Body>
              {loading ? (
                <div className="text-center text-white">Chargement...</div>
              ) : filteredOrders.length === 0 ? (
                <div className="text-center text-white">Aucune commande trouvée</div>
              ) : (
                <>
                  <Table striped bordered hover variant={darkMode ? "dark" : "light"}>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Client</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentOrders.map((order) => (
                        <tr key={order.id}>
                          <td>#{order.id}</td>
                          <td>
                            {order.idUser
                              ? `${order.idUser.nom || ""} ${order.idUser.prenom || ""}`.trim()
                              : "Client anonyme"}
                          </td>
                          <td>{formatDate(order.dateCommande)}</td>
                          <td>{order.prixTotal} TND</td>
                          <td>
                            <Badge bg={getStatusBadge(order.etatCommande)}>
                              {order.etatCommande}
                            </Badge>
                          </td>
                          <td>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => viewOrderDetails(order.id)}
                              style={{
                                borderColor: "#dd163b",
                                color: "#dd163b",
                                fontWeight: "500",
                              }}
                            >
                              View Détails
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="d-flex justify-content-center mt-4">
                      <Pagination>
                        <Pagination.First 
                          onClick={() => paginate(1)} 
                          disabled={currentPage === 1} 
                        />
                        <Pagination.Prev 
                          onClick={() => paginate(currentPage - 1)} 
                          disabled={currentPage === 1} 
                        />
                        
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                          let pageNum;
                          if (totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (currentPage >= totalPages - 2) {
                            pageNum = totalPages - 4 + i;
                          } else {
                            pageNum = currentPage - 2 + i;
                          }

                          return (
                            <Pagination.Item
                              key={pageNum}
                              active={pageNum === currentPage}
                              onClick={() => paginate(pageNum)}
                            >
                              {pageNum}
                            </Pagination.Item>
                          );
                        })}

                        <Pagination.Next 
                          onClick={() => paginate(currentPage + 1)} 
                          disabled={currentPage === totalPages} 
                        />
                        <Pagination.Last 
                          onClick={() => paginate(totalPages)} 
                          disabled={currentPage === totalPages} 
                        />
                      </Pagination>
                    </div>
                  )}
                </>
              )}
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrdersList;