import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Form, Button, InputGroup } from "react-bootstrap";
import { FaLock } from "react-icons/fa";
import API_URL from '../../api';
export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    try {
      const res = await fetch(`${API_URL}/api/v1/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      setMessage("✅ Votre mot de passe a été réinitialisé avec succès !");
      setPassword("");

      // Après 2 secondes, redirige vers la page login
      setTimeout(() => {
        navigate("/login"); // Remplace "/login" par ta route de login
      }, 2000);
    } catch (err) {
      setError("❌ " + err.message);
    }
  };

  return (
    <>
      <style>{`
        .forgot-password-background {
          background-image: url('/assets/images/bg-top.png');
          background-size: cover;
          background-position: center;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .forgot-password-container {
          background-color: rgba(255, 255, 255, 0.95);
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 0 25px rgba(0, 0, 0, 0.25);
          width: 100%;
          max-width: 500px;
          animation: fadeIn 1s ease;
        }

        @keyframes fadeIn {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0px);
            opacity: 1;
          }
        }

        .forgot-password-container h2 {
          color: #d7163a;
          font-weight: bold;
        }

        .forgot-password-container button {
          background-color: #d7163a;
          border-color: #d7163a;
          transition: all 0.3s;
        }

        .forgot-password-container button:hover {
          background-color: #c61435;
          box-shadow: 0 4px 8px rgba(215, 22, 58, 0.3);
        }
      `}</style>

      <div className="forgot-password-background">
        <div className="forgot-password-container">
          <h2 className="text-center mb-4">Reset Password</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label style={{ color: "black" }}>New</Form.Label>
              <InputGroup>
                <InputGroup.Text>
                  <FaLock />
                </InputGroup.Text>
                <Form.Control
                  type="password"
                  placeholder="Entrez le nouveau mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </InputGroup>
            </Form.Group>

            {error && <p style={{ color: "red" }}>{error}</p>}
            {message && <p style={{ color: "green" }}>{message}</p>}

            <Button type="submit" variant="primary" className="w-100">
              Réinitialiser
            </Button>
          </Form>
        </div>
      </div>
    </>
  );
}
