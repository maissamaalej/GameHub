import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import API_URL from '../../api';
export default function EditProfile() {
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

  // ✅ Charger le profil au montage
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
const response = await axios.get(`${API_URL}/api/v1/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setProfile((prev) => ({
          ...prev,
          nom: response.data.nom || '',
          prenom: response.data.prenom || '',
          email: response.data.email || '',
          phone: response.data.telephone?.toString() || '',
          adresse: response.data.adresse || '',
imagePreview: response.data.image ? `${API_URL}${response.data.image}` : null,
        }));
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to load profile');
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ✅ Changement texte
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // ✅ Upload photo preview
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

  // ✅ Submit : PUT vers backend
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

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow border-0">
            <div className="row g-0">
              
              {/* LEFT SIDE */}
              <div className="col-md-4 text-white text-center" style={{
                background: 'linear-gradient(135deg, #000000ff 0%, #d7163a 100%)',
                borderTopLeftRadius: '.5rem',
                borderBottomLeftRadius: '.5rem',
                padding: '20px'
              }}>
                <div className="mb-3">
                  <img
                    src={profile.imagePreview || 'https://via.placeholder.com/150'}
                    alt="Avatar"
                    className="img-fluid rounded-circle mt-4"
                    style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                  />
                </div>
                <h5 className="fw-bold">{profile.nom}</h5>
                <p>{profile.prenom}</p>
                
                <label className="btn btn-light btn-sm mt-2">
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>

              {/* RIGHT SIDE */}
              <div className="col-md-8">
                <div className="card-body p-4">
                  <h5 className="card-title mb-3">Edit Profile</h5>
                  {error && <div className="alert alert-danger">{error}</div>}
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label" style={{color:'black'}}>Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name="nom"
                        value={profile.nom}
                        onChange={handleChange}
                      />
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label" style={{color:'black'}}>LastName</label>
                      <input
                        type="text"
                        className="form-control"
                        name="prenom"
                        value={profile.prenom}
                        onChange={handleChange}
                      />
                    </div>
                    
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label" style={{color:'black'}}>Email</label>
                        <input
                          type="email"
                          className="form-control"
                          name="email"
                          value={profile.email}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label" style={{color:'black'}}>Phone Number</label>
                        <input
                          type="text"
                          className="form-control"
                          name="phone"
                          value={profile.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label" style={{color:'black'}}>Address</label>
                      <input
                        type="text"
                        className="form-control"
                        name="adresse"
                        value={profile.adresse}
                        onChange={handleChange}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-100" style={{backgroundColor:'#d7163a',borderColor: "#d7163a"}}>
                      Save Changes
                    </button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
