import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../api';

const Signup = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // backend expects: { name, email, password } and route /auth/signup
      const payload = {
        name: form.username,
        email: form.email,
        password: form.password
      };

      // ensure this matches your backend mount: /auth/signup
      const res = await axios.post('/auth/signup', payload);

      // if signup succeeded, backend returns { token, user }
      // optionally store token and redirect to dashboard/login
      if (res?.data?.token) {
        localStorage.setItem('token', res.data.token);
      }

      navigate('/login');
    } catch (err) {
      // show server-provided message if any (falls back to generic)
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="form-container">
      <h2>Signup</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={form.username}
          onChange={e => setForm({ ...form, username: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          value={form.email}
          type="email"
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          required
        />
        <button type="submit">Signup</button>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
};

export default Signup;
