import React, { useState } from 'react';
import { Dropdown } from 'react-bootstrap';
import { 
  House, People, BoxSeam, Cart, Gear, 
  Person, BoxArrowRight
} from 'react-bootstrap-icons';

const handleLogout = () => {
  const confirmed = window.confirm("Êtes-vous sûr de vouloir vous déconnecter ?");
  if (confirmed) {
    localStorage.removeItem('user');
    window.location.href = '/login';
  }
};

const Sidebar = () => {
  const [darkMode] = useState(false);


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

          <ul className="list-unstyled sidebar-menu" >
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
            <li style={{ marginTop: '1rem'}}>
              <Dropdown>
                <Dropdown.Toggle variant="secondary" className="d-flex align-items-center gap-2">
                  <Gear size={18} />
                  <span>Settings</span>
                </Dropdown.Toggle>
                <Dropdown.Menu className={darkMode ? 'bg-dark text-white' : 'bg-light'}>
                  <Dropdown.Item href="/admin/edit-profile" className="d-flex align-items-center">
                    <Person size={16} className="me-2" />
                    Edit Profile
                  </Dropdown.Item>
                  <Dropdown.Item onClick={handleLogout} className="d-flex align-items-center">
                    <BoxArrowRight size={16} className="me-2" />
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </li>
          </ul>
        </div> 
      
    </>
  );
};

export default Sidebar;
