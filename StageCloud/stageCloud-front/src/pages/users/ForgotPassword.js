import React, { useState } from "react";
import { Form, Button, InputGroup } from "react-bootstrap";
import { FaEnvelope } from "react-icons/fa";
import API_URL from '../../api';
export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    try {
      const res = await fetch(`${API_URL}/api/v1/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      setMessage("✅ Un lien de réinitialisation a été envoyé à votre email.");
      setEmail("");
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
          <h2 className="text-center mb-4"> MOT DE PASSE OUBLIÉ</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label style={{color:'black'}}>Email</Form.Label>
              <InputGroup>
                <InputGroup.Text><FaEnvelope /></InputGroup.Text>
                <Form.Control
                  type="email"
                  placeholder="Write Your Email adress here"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </InputGroup>
            </Form.Group>

            {error && <p style={{ color: "red" }}>{error}</p>}
            {message && <p style={{ color: "green" }}>{message}</p>}

            <Button type="submit" variant="primary" className="w-100">
              Envoyer le lien de réinitialisation
            </Button>
          </Form>
        </div>
      </div>
    </>
  );
}
