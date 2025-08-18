import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form,Dropdown } from 'react-bootstrap';
import { 
  House, People, BoxSeam, Cart, Gear, 
  PersonCircle, Bell, MoonStars, Sun,
   Person, BoxArrowRight 
} from 'react-bootstrap-icons';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import API_URL from '../../api';
const EditProfileAdmin = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [profile, setProfile] = useState({
    nom: '',
    prenom: '',
    email: '',
    phone: '',
    adresse: '',
    image: null,
    imagePreview: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Charger les données du profil
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_URL}/api/v1/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setProfile({
          nom: response.data.nom || '',
          prenom: response.data.prenom || '',
          email: response.data.email || '',
          phone: response.data.telephone?.toString() || '',
          adresse: response.data.adresse || '',
          imagePreview: response.data.image ? `${API_URL}${response.data.image}` : null,
        });
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to load profile');
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile({
        ...profile,
        image: file,
        imagePreview: URL.createObjectURL(file),
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('nom', profile.nom);
      formData.append('prenom', profile.prenom);
      formData.append('email', profile.email);
      formData.append('phone', profile.phone);
      formData.append('adresse', profile.adresse);
      if (profile.image) {
        formData.append('image', profile.image);
      }

      await axios.put(`${API_URL}/api/v1/auth/profile`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Profile updated successfully!');
    } catch (err) {
      console.error(err);
      setError('Failed to update profile');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;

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
            <li style={{ marginBottom: '1rem' }}>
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

        {/* Contenu principal - Formulaire d'édition */}
        <div style={{ flexGrow: 1, padding: '2rem', color: darkMode ? 'white' : 'black' }}>
          {/* Barre supérieure */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {profile.imagePreview ? (
                <img 
                  src={profile.imagePreview} 
                  alt="Profile"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <PersonCircle size={35} />
              )}
              <span style={{ fontWeight: '600',color:'white' }}>{profile.nom}</span>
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
          {/* Formulaire d'édition */}
          <Card className="shadow">
            <Card.Body>
              <Card.Title className="mb-4">Edit Profile</Card.Title>
              {error && <div className="alert alert-danger">{error}</div>}
              
              <Form onSubmit={handleSubmit}>
                <Row>
                  {/* Colonne gauche - Photo de profil */}
                  <Col md={4}>
                    <div className="text-center mb-4">
                      <img
                        src={profile.imagePreview || 'https://via.placeholder.com/150'}
                        alt="Profile"
                        className="img-fluid rounded-circle"
                        style={{ 
                          width: '150px', 
                          height: '150px', 
                          objectFit: 'cover',
                          border: `3px solid ${darkMode ? '#6f00ff' : '#d7163a'}`
                        }}
                      />
                      <Form.Group controlId="formImage" className="mt-3">
                        <Form.Label className="btn btn-primary" style={{ 
                          backgroundColor: darkMode ? '#6f00ff' : '#d7163a',
                          borderColor: darkMode ? '#6f00ff' : '#d7163a',
                          cursor: 'pointer'
                        }}>
                          Change Photo
                          <Form.Control
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            style={{ display: 'none' }}
                          />
                        </Form.Label>
                      </Form.Group>
                    </div>
                  </Col>

                  {/* Colonne droite - Formulaire */}
                  <Col md={8}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>First Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="nom"
                            value={profile.nom}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Last Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="prenom"
                            value={profile.prenom}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        type="text"
                        name="phone"
                        value={profile.phone}
                        onChange={handleChange}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        type="text"
                        name="adresse"
                        value={profile.adresse}
                        onChange={handleChange}
                      />
                    </Form.Group>

                    <Button 
                      variant="primary" 
                      type="submit"
                      style={{ 
                        backgroundColor: darkMode ? '#6f00ff' : '#d7163a',
                        borderColor: darkMode ? '#6f00ff' : '#d7163a'
                      }}
                    >
                      Save Changes
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>
        </div>
      </div>
    </>
  );
};

export default EditProfileAdmin;