import React, { useEffect, useRef, useState } from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import Chart from 'chart.js/auto';
import axios from 'axios';
import { Dropdown } from 'react-bootstrap';
import { 
  House, People, BoxSeam, Cart, Gear, 
  PersonCircle, Bell, MoonStars, Sun,
   Person, BoxArrowRight 
} from 'react-bootstrap-icons';
import API_URL from '../../api';
 const handleLogout = () => {
  const confirmed = window.confirm("Êtes-vous sûr de vouloir vous déconnecter ?");
  if (confirmed) {
    localStorage.removeItem('user'); // Supprime les infos de session
    window.location.href = '/login'; // Redirige vers login
  }
};

const Dashboard = () => {
   const [userCount, setUserCount] = useState(0);
   const [productCount, setProductCount] = useState(0);

  const salesCanvasRef = useRef(null);
  const activityCanvasRef = useRef(null);
  const performanceCanvasRef = useRef(null);

  const salesChartInstance = useRef(null);
  const activityChartInstance = useRef(null);
  const performanceChartInstance = useRef(null);

  const [darkMode, setDarkMode] = useState(false);

  const [user, setUser] = useState(null);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  useEffect(() => {

  axios.get(`${API_URL}/api/v1/user/count-users`) 
      .then(response => {
        setUserCount(response.data);
      })
      .catch(error => {
        console.error("Erreur lors du comptage des utilisateurs:", error);
      });

      axios.get(`${API_URL}/api/jeux/count-jeux`)
    .then(response => {
      setProductCount(response.data);
    })
    .catch(error => {
      console.error("Erreur lors du comptage des produits:", error);
    });


    const storedUser = localStorage.getItem('user');
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }
    if (salesChartInstance.current) salesChartInstance.current.destroy();
    if (activityChartInstance.current) activityChartInstance.current.destroy();
    if (performanceChartInstance.current) performanceChartInstance.current.destroy();

    salesChartInstance.current = new Chart(salesCanvasRef.current.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
          label: 'Ventes',
          data: [120, 190, 300, 500, 200],
          backgroundColor: darkMode ? 'rgba(54, 162, 235, 0.8)' : 'rgba(54, 162, 235, 0.6)',
        }],
      },
      options: {
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, ticks: { color: darkMode ? '#eee' : '#000' } },
          x: { ticks: { color: darkMode ? '#eee' : '#000' } },
        }
      }
    });

    activityChartInstance.current = new Chart(activityCanvasRef.current.getContext('2d'), {
      type: 'line',
      data: {
        labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'],
        datasets: [{
          label: 'Activité',
          data: [20, 45, 28, 80, 60],
          borderColor: darkMode ? 'rgba(255, 99, 132, 0.9)' : 'rgba(255, 99, 132, 1)',
          backgroundColor: darkMode ? 'rgba(255, 99, 132, 0.3)' : 'rgba(255, 99, 132, 0.2)',
          tension: 0.4,
        }],
      },
      options: {
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, ticks: { color: darkMode ? '#eee' : '#000' } },
          x: { ticks: { color: darkMode ? '#eee' : '#000' } },
        }
      }
    });

    performanceChartInstance.current = new Chart(performanceCanvasRef.current.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Action', 'Adventure', 'RPG', 'Racing', 'Platformer', 'Shooter', 'Survival-Horror', 'BattleRoyale','Fighting','Rhythm'],
        datasets: [{
          label: 'Performance',
          data: [3,4,2,1,3,1,4,1,1,1],
          backgroundColor: [
            darkMode ? 'rgba(255, 206, 86, 0.8)' : 'rgba(255, 206, 86, 0.6)',
            darkMode ? 'rgba(75, 192, 192, 0.8)' : 'rgba(75, 192, 192, 0.6)',
            darkMode ? 'rgba(153, 102, 255, 0.8)' : 'rgba(153, 102, 255, 0.6)',
            darkMode ? 'rgba(255, 128, 86, 0.8)' : 'rgba(255, 111, 86, 0.6)',
            darkMode ? 'rgba(75, 81, 192, 0.8)' : 'rgba(75, 100, 192, 0.6)',
            darkMode ? 'rgba(219, 102, 255, 0.8)' : 'rgba(184, 102, 255, 0.6)',
            darkMode ? 'rgba(255, 102, 171, 0.8)' : 'rgba(255, 102, 227, 0.6)',
            darkMode ? 'rgba(86, 199, 255, 0.8)' : 'rgba(86, 221, 255, 0.6)',
            darkMode ? 'rgba(143, 192, 75, 0.8)' : 'rgba(108, 192, 75, 0.6)',
            darkMode ? 'rgba(255, 168, 102, 0.8)' : 'rgba(255, 224, 102, 0.6)',
          ],
        }],
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: darkMode ? '#eee' : '#000' },
            position: 'right',
          }
        }
      }
    });

    return () => {
      salesChartInstance.current?.destroy();
      activityChartInstance.current?.destroy();
      performanceChartInstance.current?.destroy();
    };
  }, [darkMode]);

  const cardsData = [
    { title: "Number of users", value: userCount, bgColor: 'rgba(72, 40, 167, 0.7)', icon: <People size={30} className="me-3" /> },
    { title: "Number of orders", value: 754, bgColor: 'rgba(255, 8, 0, 0.7)', icon: <Cart size={30} className="me-3" /> },
    { title: "Number of products", value: productCount, bgColor: 'rgba(195, 195, 195, 0.7)', icon: <BoxSeam size={30} className="me-3" /> },
  ];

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
        
        @keyframes pulse-red {
          0% { text-shadow: 0 0 5px #ff0000; }
          50% { text-shadow: 0 0 15px #ff0000; }
          100% { text-shadow: 0 0 5px #ff0000; }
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
      src={`${API_URL}${user.image}`} // ← adapte ce chemin à ton API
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

          <h2 className="mb-4 text-center">Dashboard</h2>

          {/* Top Cards */}
          <Row className="mb-4">
            {cardsData.map(({ title, value, bgColor, icon }, idx) => (
              <Col key={idx} md={4}>
                <Card
                  className="mb-3 shadow d-flex flex-row align-items-center"
                  style={{
                    padding: '1rem 1.5rem',
                    backgroundColor: bgColor,
                    color: 'white',
                    borderRadius: '12px',
                    justifyContent: 'center',
                    textAlign: 'center',
                  }}
                >
                  {React.cloneElement(icon, { className: 'me-3' })}
                  <div>
                    <Card.Title>{title}</Card.Title>
                    <Card.Text style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: 0 }}>{value}</Card.Text>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Charts */}
          <Row>
            <Col md={6} className="mb-4">
              <Card className="shadow" style={{ height: '320px', backgroundColor: darkMode ? '#1c1c1c' : '#fff', color: darkMode ? 'white' : 'black' }}>
                <Card.Body>
                  <Card.Title style={{ color: darkMode ? 'white' : 'black' }}>Statistiques des ventes</Card.Title>
                  <div style={{ height: '260px' }}>
                    <canvas ref={salesCanvasRef}></canvas>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} className="mb-4">
              <Card className="shadow" style={{ height: '320px', backgroundColor: darkMode ? '#1c1c1c' : '#fff', color: darkMode ? 'white' : 'black' }}>
                <Card.Body>
                  <Card.Title style={{ color: darkMode ? 'white' : 'black' }}>Activité</Card.Title>
                  <div style={{ height: '260px' }}>
                    <canvas ref={activityCanvasRef}></canvas>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row>
            <Col md={12}>
              <Card className="shadow" style={{ height: '320px', backgroundColor: darkMode ? '#1c1c1c' : '#fff', color: darkMode ? 'white' : 'black' }}>
                <Card.Body>
                  <Card.Title style={{ color: darkMode ? 'white' : 'black' }}>Performance</Card.Title>
                  <div style={{ height: '260px' }}>
                    <canvas ref={performanceCanvasRef}></canvas>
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
export default Dashboard;