import React, { useState } from "react";
import { Container, Tabs, Tab, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import API_URL from '../../api';
export default function LoginRegister() {
  const [key, setKey] = useState("login");
  // États pour login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState(null);
  const [loginSuccess, setLoginSuccess] = useState(null);

  // États pour register
  const [registerNom, setRegisterNom] = useState("");
  const [registerPrenom, setRegisterPrenom] = useState("");
  const [registerTelephone, setRegisterTelephone] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerError, setRegisterError] = useState(null);
  const [registerSuccess, setRegisterSuccess] = useState(null);

  // Navigation
  const navigate = useNavigate();



  // Handler pour login
 const handleLoginSubmit = async (e) => {
  e.preventDefault();
  setLoginError(null);
  setLoginSuccess(null);

  try {
        const res = await fetch(`${API_URL}/api/v1/auth/signin`, {
        method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }), credentials: "include"
        });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(errorText || "Erreur lors de la connexion");
    }

    const data = await res.json();
    const token = data.token;
    localStorage.setItem("token", token);

    // Décoder le token pour vérifier le rôle
    const base64Payload = token.split('.')[1];
    const decodedPayload = JSON.parse(atob(base64Payload));
    const role = decodedPayload.role;

    const profileRes = await fetch(`${API_URL}/api/v1/auth/profile`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      }, credentials: "include"
    });

    if (!profileRes.ok) {
      throw new Error("Impossible de récupérer le profil utilisateur");
    }

    const user = await profileRes.json();
console.log("User profile fetched:", user);
localStorage.setItem("user", JSON.stringify(user));
localStorage.setItem("userId", user.id);



    setLoginSuccess("Connection successful!");
    setLoginEmail("");
    setLoginPassword("");

    // Redirection
    if (role === "ADMIN") {
      navigate("/admin/dashboard");
      window.location.reload(); 
    } else {
      navigate("/Home2", {
        state: { loginSuccessMessage: " Connection successful!" },
      });
    }

  } catch (error) {
    setLoginError("Failed To Connect");
  }
};


  // Handle pour register
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setRegisterError(null);
    setRegisterSuccess(null);

    const payload = {
      nom: registerNom,
      prenom: registerPrenom,
      telephone: registerTelephone,
      email: registerEmail,
      password: registerPassword,
    };

    try {
      const res = await fetch(`${API_URL}/api/v1/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload), credentials: "include"
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Erreur lors de l'inscription");
      }

      await res.json();
      setRegisterSuccess("Registration successful! You can now log in.");
      setRegisterNom("");
      setRegisterPrenom("");
      setRegisterTelephone("");
      setRegisterEmail("");
      setRegisterPassword("");
      setKey("login");
    } catch (error) {
      setRegisterError("❌ " + error.message);
    }
  };

  return (
    <>
      <style>{`
        .nav-tabs {
          background-color: transparent !important;
        }
        .nav-item .nav-link {
          background-color: transparent !important;
          border: none !important;
          border-bottom: none !important;
        }
        .nav-item .nav-link.active {
          background-color: #ffffff !important;
          border: none !important;
          border-bottom: none !important;
        }
        .nav-tabs .nav-item {
          background-color: transparent !important;
        }
        .login-link {
          color: #d7163a;
          text-decoration: underline;
          cursor: pointer;
        }
        .login-link:hover {
          color: #c61435;
        }
      `}</style>

      <div
        style={{
          backgroundImage: 'url("/assets/images/bg-top.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            zIndex: 1,
          }}
        />
        <Container
          className="p-3 my-5 d-flex flex-column w-50"
          style={{
            marginLeft: "auto",
            marginRight: "auto",
            position: "relative",
            zIndex: 2,
            top: "50px",
          }}
        >
          <h1 className="text-center mb-4 text-white">Welcome to GameHub</h1>
          <Tabs activeKey={key} onSelect={(k) => setKey(k)} className="mb-3" justify>
            {/* LOGIN TAB */}
            <Tab
              eventKey="login"
              title={
                <span
                  style={{
                    color: "#ff0000",
                    backgroundColor: key === "login" ? "#ffffff" : "transparent",
                    padding: "5px 15px",
                    borderRadius: "5px",
                    fontWeight: "bold",
                  }}
                >
                  Login
                </span>
              }
            >
              <Form onSubmit={handleLoginSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="text-white">Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-white">Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Form.Check
                    type="checkbox"
                    label={<span className="text-white">Remember me</span>}
                  />
                  <Link to="/forgot-password" className="login-link">
                     Forgot password?
                  </Link>

                </div>

                {loginError && <p style={{ color: "red", marginTop: "10px" }}>{loginError}</p>}
                {loginSuccess && <p style={{ color: "lightgreen", marginTop: "10px" }}>{loginSuccess}</p>}

                <Button
                  variant="primary"
                  type="submit"
                  className="w-100"
                  style={{
                    backgroundColor: "#d7163a",
                    borderColor: "#d7163a",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#c61435";
                    e.target.style.boxShadow = "0 4px 8px rgba(215, 22, 58, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "#d7163a";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  Sign in
                </Button>
              </Form>
            </Tab>

            {/* REGISTER TAB */}
            <Tab
              eventKey="register"
              title={
                <span
                  style={{
                    color: "#ff0000",
                    backgroundColor: key === "register" ? "#ffffff" : "transparent",
                    padding: "5px 15px",
                    borderRadius: "5px",
                    fontWeight: "bold",
                  }}
                >
                  Register
                </span>
              }
            >
              <Form onSubmit={handleRegisterSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="text-white">FirstName</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="FirstName"
                    value={registerNom}
                    onChange={(e) => setRegisterNom(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-white">LastName</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="LastName"
                    value={registerPrenom}
                    onChange={(e) => setRegisterPrenom(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-white">Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    placeholder="Phone Number"
                    value={registerTelephone}
                    onChange={(e) => setRegisterTelephone(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-white">Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-white">Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                {registerError && <p style={{ color: "red", marginTop: "10px" }}>{registerError}</p>}
                {registerSuccess && <p style={{ color: "lightgreen", marginTop: "10px" }}>{registerSuccess}</p>}

                <Button
                  type="submit"
                  className="w-100"
                  style={{
                    backgroundColor: "#d7163a",
                    borderColor: "#d7163a",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#c61435";
                    e.target.style.boxShadow = "0 4px 8px rgba(215, 22, 58, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "#d7163a";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  Sign up
                </Button>
              </Form>
            </Tab>
          </Tabs>
        </Container>
      </div>
    </>
  );
}
