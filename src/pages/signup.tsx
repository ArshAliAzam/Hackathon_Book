import React, { useState } from 'react';
import Layout from '@theme/Layout';
import axios, { AxiosError } from 'axios';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [softwareBackground, setSoftwareBackground] = useState('');
  const [hardwareBackground, setHardwareBackground] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      // Assuming your backend is running on http://localhost:8000
      const response = await axios.post('http://localhost:8000/api/v1/auth/signup', {
        email,
        password,
        software_background: softwareBackground,
        hardware_background: hardwareBackground,
      });
      setMessage(response.data.message || 'Signup successful!');
    } catch (error: AxiosError) {
      setMessage(error.response?.data?.detail || error.message || 'Signup failed.');
    }
  };

  return (
    <Layout title="Sign Up" description="Sign up for the AI/Spec-Driven Docusaurus Book">
      <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
        <div style={{ maxWidth: '500px', width: '100%', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h1>Sign Up</h1>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="password" style={{ display: 'block', marginBottom: '5px' }}>Password:</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="softwareBackground" style={{ display: 'block', marginBottom: '5px' }}>Software Background:</label>
              <select
                id="softwareBackground"
                value={softwareBackground}
                onChange={(e) => setSoftwareBackground(e.target.value)}
                required
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
              >
                <option value="">Select an option</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="expert">Expert</option>
              </select>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="hardwareBackground" style={{ display: 'block', marginBottom: '5px' }}>Hardware Background:</label>
              <select
                id="hardwareBackground"
                value={hardwareBackground}
                onChange={(e) => setHardwareBackground(e.target.value)}
                required
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
              >
                <option value="">Select an option</option>
                <option value="none">None</option>
                <option value="some">Some experience</option>
                <option value="expert">Expert</option>
              </select>
            </div>
            <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Sign Up</button>
          </form>
          {message && <p style={{ marginTop: '15px', textAlign: 'center' }}>{message}</p>}
        </div>
      </main>
    </Layout>
  );
}

export default Signup;