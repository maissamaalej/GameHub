import React from 'react';
import './App.css';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';

import Products from './pages/Dashboard/Products';
import HomePage from './pages/home';
import LoginRegister from './pages/users/LoginRegister';
import HeaderComponent from './Layers/header';
import FooterCompnent from './Layers/Footer';
import ForgotPassword from './pages/users/ForgotPassword';
import ResetPassword from './pages/users/ResetPassword';
import Home2 from './pages/home2';
import EditProfilePage from './pages/users/EditProfile';
import OurStore from './pages/Product/Store';
import Dashboard from './pages/Dashboard/Dashboard';
import EditProfileAdmin from './pages/users/EditProfileAdmin';
import ListUser from './pages/Dashboard/UserList';
import AddProduct from './pages/Dashboard/addProduct';
import EditProduct from './pages/Dashboard/EditProduct';
import Productdetails from './pages/Product/ProductDetails';
import Commande from './pages/Product/Commande';
import Order from './pages/Dashboard/Orders';
import OrderDetails from './pages/Dashboard/OrderDetails'
function App() {
  const location = useLocation();
  
const hideCartIcon = location.pathname === "/Commande";

  // 1. Routes statiques à masquer
  const hideHeaderFooterRoutes = [
    "/login",
    "/forgot-password",
    "/reset-password",
    "/admin/dashboard",
    "/admin/edit-profile",
    "/admin/ListUser",
    "/admin/products",
    "/jeu/add-product",
    "/admin/ListOrder"
  ];
  
  const dynamicShowProfileRoutesPatterns = [
  /^\/store-product\/\d+$/,
];
  // Routes dynamiques à masquer (regex)

  const dynamicHideRoutesPatterns = [
    /^\/admin\/edit-product\/\d+$/, 
      /^\/admin\/orders\/\d+$/   

    
  ];

  //  d'afficher Header/Footer
  const shouldHideHeaderFooter =
    hideHeaderFooterRoutes.includes(location.pathname) ||
    dynamicHideRoutesPatterns.some(pattern => pattern.test(location.pathname));

  const isHome = location.pathname === "/";
const showProfileAndLogout =
  ["/Home2", "/profile/edit", "/store", "/admin/dashboard","/Commande"].includes(location.pathname) ||
  dynamicShowProfileRoutesPatterns.some(pattern => pattern.test(location.pathname));
  // Auth check
  const token = localStorage.getItem("token");
  const isAuthenticated = !!token;

  const getUserRoleFromToken = () => {
    if (!token) return null;
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
          .join('')
      );
      const decoded = JSON.parse(jsonPayload);
      return decoded.role || null;
    } catch (e) {
      return null;
    }
  };

  const userRole = getUserRoleFromToken();

  return (
    <div>
      {!shouldHideHeaderFooter && (
        <HeaderComponent
          showProfile={showProfileAndLogout}
          showLogout={showProfileAndLogout}
          showLogin={isHome}
        />
      )}

      <Routes>
        {/* ✅ Public routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginRegister />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* ✅ Protected routes */}
        <Route
          path="/store"
          element={isAuthenticated ? <OurStore /> : <Navigate to="/login" replace />}
        />
        <Route path="/store-product/:id" element={<Productdetails />} />
        <Route
          path="/Home2"
          element={isAuthenticated ? <Home2 /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/profile/edit"
          element={isAuthenticated ? <EditProfilePage /> : <Navigate to="/login" replace />}
        />

        {/* ✅ Admin Dashboard routes */}
        <Route
          path="/admin/dashboard"
          element={
            isAuthenticated && userRole === "ADMIN" ? (
              <Dashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="/admin/edit-profile" element={<EditProfileAdmin />} />
        <Route path="/admin/ListUser" element={<ListUser />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/jeu/add-product" element={<AddProduct />} />
        <Route path="/admin/edit-product/:id" element={<EditProduct />} />
         <Route path="/Commande" element={<Commande />} />
         <Route path="/admin/ListOrder" element= {<Order />} />
         <Route path="/admin/orders/:orderId" element={<OrderDetails />} />


      </Routes>

      {!shouldHideHeaderFooter && <FooterCompnent />}
    </div>
  );
}

export default App;
