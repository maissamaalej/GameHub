import React, { useEffect, useState } from "react";
import axios from "axios";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, useStripe, useElements, CardNumberElement, CardExpiryElement, CardCvcElement } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import API_URL from '../../api';
// Initialiser Stripe avec votre clé publique
const stripePromise = loadStripe("pk_test_51RoYHQ30fqRqgroibQvS404B0dHTyjJn6amARqXr3HgMQvPEi0RWWMTMQnfTMVm6IjflZw3wZdcbME5J1eih4Sp600w773zlZd");

const stripeStyle = {
  style: {
    base: {
      color: '#ffffff',
      fontSize: '16px',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#fa755a',
    },
  },
};

const styles = {
  container: {
    color: "#e0e0e0",
    padding: "30px 20px",
    maxWidth: "800px",
    margin: "0 auto",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#171e22",
    minHeight: "100vh"
  },
  section: {
    marginBottom: "40px",
    backgroundColor: "#1e262c",
    borderRadius: "8px",
    padding: "25px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    border: "1px solid #2d3743"
  },
  title: {
    color: "#e74c3c",
    fontSize: "20px",
    marginBottom: "20px",
    paddingBottom: "10px",
    borderBottom: "1px solid #2d3743"
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "15px"
  },
  infoItem: {
    display: "flex",
    flexDirection: "column",
    gap: "5px"
  },
  infoLabel: {
    color: "#95a5a6",
    fontSize: "14px"
  },
  infoValue: {
    color: "#ffffff",
    fontSize: "16px"
  },
  commandBox: {
    backgroundColor: "#1e262c",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
    border: "1px solid #2d3743"
  },
  orderHeader: {
    marginBottom: "15px"
  },
  orderDate: {
    color: "#bdc3c7",
    fontSize: "14px"
  },
  subTitle: {
    color: "#e74c3c",
    fontSize: "16px",
    margin: "20px 0 15px 0",
    paddingBottom: "8px",
    borderBottom: "1px solid #2d3743"
  },
  gamesList: {
    marginBottom: "20px"
  },
  gameItem: {
    display: "flex",
    alignItems: "center",
    padding: "12px 0",
    borderBottom: "1px solid #2d3743"
  },
  gameImage: {
    width: "80px",
    height: "60px",
    objectFit: "cover",
    borderRadius: "4px",
    marginRight: "15px"
  },
  gameDetails: {
    flex: 1
  },
  gameTitle: {
    margin: "0 0 5px 0",
    color: "#ffffff",
    fontSize: "16px"
  },
  gameMeta: {
    display: "flex",
    justifyContent: "space-between",
    color: "#bdc3c7",
    fontSize: "14px"
  },
  gameTotal: {
    fontWeight: "bold",
    color: "#ffffff"
  },
  gameError: {
    color: "#e74c3c",
    margin: 0
  },
  orderTotal: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: "15px",
    borderTop: "1px solid #2d3743",
    fontSize: "18px",
    fontWeight: "bold"
  },
  totalAmount: {
    color: "#e74c3c",
    fontSize: "20px"
  },
  paymentForm: {
    maxWidth: '500px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#2d3743',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
  },
  formLabel: {
    display: 'block',
    marginBottom: '8px',
    color: '#e0e0e0',
    fontSize: '14px',
    fontWeight: '500'
  },
  formInput: {
    width: '100%',
    padding: '12px',
    marginBottom: '20px',
    border: '1px solid #3e4a58',
    borderRadius: '4px',
    backgroundColor: '#1e262c',
    color: '#ffffff',
    fontSize: '16px',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s'
  },
  stripeInputContainer: {
    padding: '12px',
    marginBottom: '20px',
    border: '1px solid #3e4a58',
    borderRadius: '4px',
    backgroundColor: '#1e262c'
  },
  formRow: {
    display: 'flex',
    gap: '20px'
  },
  formCol: {
    flex: 1
  },
  submitButton: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    marginTop: '10px'
  },
  errorMessage: {
    color: '#e74c3c',
    fontSize: '14px',
    margin: '10px 0',
    textAlign: 'center'
  },
  successMessage: {
    color: '#27ae60',
    fontSize: '14px',
    margin: '10px 0',
    textAlign: 'center'
  },
  errorBox: {
    backgroundColor: "#c0392b",
    color: "white",
    padding: "15px",
    borderRadius: "4px",
    marginBottom: "20px",
    textAlign: "center"
  },
  noOrderText: {
    color: "#95a5a6",
    fontStyle: "italic",
    textAlign: "center"
  }
};

const CheckoutForm = ({ amount, onPaymentSuccess, clientSecret }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [cardholderName, setCardholderName] = useState("");
  const [paymentDate, setPaymentDate] = useState(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  
  const handleSubmit = async (event) => {
  event.preventDefault();

  if (!stripe || !elements) return;

  setLoading(true);
  setError(null);
  setMessage(null);

  try {
    // 1. Créer le PaymentIntent côté backend au moment du paiement
    const response = await axios.post(`${API_URL}/api/payment/create-payment-intent`, {
      amount: Math.round(amount * 100),
      currency: "usd"
    });

    const clientSecret = response.data.clientSecret;

    // 2. Confirmer le paiement avec Stripe
    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardNumberElement),
        billing_details: {
          name: cardholderName,
        },
      },
    });

    if (error) {
      setError(error.message);
    } else if (paymentIntent.status === "succeeded") {
      setMessage("Payment succeeded!");

      // Reset panier ou autre action
      await axios.post(`${API_URL}/api/panier/reset`, null, {
        params: { userId: JSON.parse(localStorage.getItem("user")).id },
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      window.dispatchEvent(new Event('cartUpdated'));

      navigate("/store");
      onPaymentSuccess();
    }
  } catch (err) {
    setError(err.response?.data?.message || err.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <form onSubmit={handleSubmit} style={styles.paymentForm}>
      <label style={styles.formLabel}>Cardholder Name</label>
      <input
        type="text"
        value={cardholderName}
        onChange={(e) => setCardholderName(e.target.value)}
        required
        style={styles.formInput}
        placeholder="John Doe"
      />

      <label style={styles.formLabel}>Card Number</label>
      <div style={styles.stripeInputContainer}>
        <CardNumberElement options={stripeStyle} />
      </div>

      <div style={styles.formRow}>
        <div style={styles.formCol}>
          <label style={styles.formLabel}>Expiration Date</label>
          <div style={styles.stripeInputContainer}>
            <CardExpiryElement options={stripeStyle} />
          </div>
        </div>
        <div style={styles.formCol}>
          <label style={styles.formLabel}>CVC</label>
          <div style={styles.stripeInputContainer}>
            <CardCvcElement options={stripeStyle} />
          </div>
        </div>
      </div>

      {error && <div style={styles.errorMessage}>{error}</div>}
      {message && <div style={styles.successMessage}>{message}</div>}

      <button
        type="submit"
        disabled={!stripe || loading}
        style={styles.submitButton}
      >
        {loading ? "Processing..." : `Pay ${amount.toFixed(2)} TND`}
      </button>
    </form>
  );
};

const Commande = () => {
  const [user, setUser] = useState(null);
  const [commande, setCommande] = useState(null);
  const [error, setError] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    document.body.style.backgroundColor = '#171e22';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must be logged in");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/commande/user`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        const data = res.data;
        setUser(data.user);
        setCommande(data.commande || null);

      } catch (err) {
        setError(err.response?.data?.message || "Error retrieving data.");
      }
    };

    fetchData();
  }, []);

 
  return (
    <div style={styles.container}>
      {error && <div style={styles.errorBox}>{error}</div>}

      {user && (
        <section style={styles.section}>
          <h3 style={styles.title}>Client Information</h3>
          <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>First Name:</span>
              <span style={styles.infoValue}>{user.nom}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Last Name:</span>
              <span style={styles.infoValue}>{user.prenom}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Phone:</span>
              <span style={styles.infoValue}>{user.phone}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Address:</span>
              <span style={styles.infoValue}>{user.address}</span>
            </div>
          </div>
        </section>
      )}

      <section style={styles.section}>
        <h3 style={styles.title}>Your Order</h3>

        {!commande ? (
          <p style={styles.noOrderText}>You have no orders yet.</p>
        ) : (
          <div style={styles.commandBox}>
            <div style={styles.orderHeader}>
              <span style={styles.orderDate}>
                Date: {new Date(commande.dateCommande).toLocaleString()}
              </span>
            </div>

            {commande.lignes && commande.lignes.length > 0 ? (
              <div style={{ marginTop: 15 }}>
                <h4 style={styles.subTitle}>Ordered Games:</h4>
                <div style={styles.gamesList}>
                  {commande.lignes.map((ligne) => (
                    <div key={ligne.id} style={styles.gameItem}>
                      {ligne.jeu ? (
                        <>
                          <img
                            src={ligne.jeu.image}
                            alt={ligne.jeu.titre}
                            style={styles.gameImage}
                          />
                          <div style={styles.gameDetails}>
                            <p style={styles.gameTitle}>{ligne.jeu.titre}</p>
                            <div style={styles.gameMeta}>
                              <span>{ligne.jeu.prix} TND × {ligne.quantite}</span>
                              <span style={styles.gameTotal}>
                                {(ligne.jeu.prix * ligne.quantite).toFixed(2)} TND
                              </span>
                            </div>
                          </div>
                        </>
                      ) : (
                        <p style={styles.gameError}>Game details unavailable</p>
                      )}
                    </div>
                  ))}
                </div>
                <div style={styles.orderTotal}>
                  <span>Total:</span>
                  <span style={styles.totalAmount}>{commande.prixTotal} TND</span>
                </div>
              </div>
            ) : (
              <p style={styles.noOrderText}>No games in this order.</p>
            )}
          </div>
        )}
      </section>

      {commande && (
  <section style={styles.section}>
    <h3 style={styles.title}>Payment</h3>
    {paymentSuccess ? (
      <div style={styles.successMessage}>
        Payment completed successfully!
      </div>
    ) : (
      <Elements stripe={stripePromise}>
        <CheckoutForm
          amount={commande.prixTotal}
          onPaymentSuccess={() => setPaymentSuccess(true)}
        />
      </Elements>
    )}
  </section>
)}

    </div>
  );
};

export default Commande;
