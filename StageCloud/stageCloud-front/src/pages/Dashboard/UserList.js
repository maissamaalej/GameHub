import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Dropdown } from 'react-bootstrap';
import {
  House,
  People,
  BoxSeam,
  Cart,
  Gear,
  PersonCircle,
  Bell,
  MoonStars,
  Sun,
  Person,
  BoxArrowRight,
  Trash
} from 'react-bootstrap-icons';
import axios from 'axios';
import API_URL from '../../api';
const ListUsers = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null); // utilisateur connecté
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 8;

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleLogout = () => {
    const confirmed = window.confirm("Êtes-vous sûr de vouloir vous déconnecter ?");
    if (confirmed) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
  };

    // ✅ Fonction de suppression
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/api/v1/user/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(users.filter((u) => u.id !== id));
    } catch (error) {
      console.error("Erreur lors de la suppression de l'utilisateur :", error);
    }
  };

 useEffect(() => {
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');

      const headers = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await axios.get(`${API_URL}/api/v1/user/Listusers`, {
        headers: headers,
      });
      setUsers(response.data);
    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des utilisateurs.");
    }
  };

  const savedUser = JSON.parse(localStorage.getItem('user'));
  if (savedUser) {
    setUser(savedUser);
  }

  fetchUsers();
}, []);

const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);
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
        }
        .sidebar-link:hover {
          color: #6f00ffff;
          animation: pulse-white 1s infinite;
          transform: scale(1.1);
        }
        @keyframes pulse-white {
          0% { text-shadow: 0 0 5px white; }
          50% { text-shadow: 0 0 15px white; }
          100% { text-shadow: 0 0 5px white; }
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
          color: 'white',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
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
                <Dropdown.Menu className={darkMode ? 'bg-light text-white' : ''}>
                  <Dropdown.Item href="/admin/edit-profile">
                    <Person size={16} className="me-2" />
                    Edit Profile
                  </Dropdown.Item>
                  <Dropdown.Item onClick={handleLogout}>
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
              <span style={{ fontWeight: '600' }}>{user?.nom || 'Utilisateur'}</span>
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




          <h2 className="mb-4">List of Users</h2>
          {error && <div className="text-danger mb-3">{error}</div>}

          <Row>
      <Col>
        <Card>
          <Card.Body>
            <h4 className="mb-3">Liste des Utilisateurs</h4>
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Image</th>
                  <th>FirstName</th>
                  <th>LastName</th>
                  <th>Email</th>
                  <th>Phone Number</th>
                  <th>Address</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map((u, index) => (
                  <tr key={index}>
                    <td>
                      {u.image ? (
                        <img
                          src={`${API_URL}${u.image}`}
                          alt="User"
                          width="50"
                          height="50"
                          style={{ borderRadius: "50%" }}
                        />
                      ) : (
                        <Person size={30} />
                      )}
                    </td>
                    <td>{u.prenom}</td>
                    <td>{u.nom}</td>
                    <td>{u.email}</td>
                    <td>{u.telephone}</td>
                    <td>{u.adresse}</td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => {
                          if (window.confirm("Are you sure you want to delete this user?")) {
                            handleDelete(u.id);
                          }
                        }}
                      >
                        <Trash /> Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="d-flex justify-content-center mt-3">
              <nav>
                <ul className="pagination">
                  {Array.from({ length: totalPages }, (_, i) => (
                    <li
                      key={i}
                      className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(i + 1)}
                        style={currentPage === i + 1 ? { backgroundColor: "#1c0148ff", borderColor: "#5e00f5ff", color: "white" } : {}}
                    >
                        {i + 1}
                    </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
        </div>
      </div>
    </>
  );
};

export default ListUsers;
