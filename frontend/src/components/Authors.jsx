import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Authors() {
  const [authors, setAuthors] = useState([]);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const fetchAuthors = async () => {
    try {
      const res = await axios.get(`${API_URL}/authors`);
      setAuthors(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/authors`, { name, bio });
      setName('');
      setBio('');
      fetchAuthors();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/authors/${id}`);
      fetchAuthors();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h2>Manage Authors</h2>
      
      <form onSubmit={handleSubmit} className="form-group">
        <div>
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label>Bio:</label>
          <input type="text" value={bio} onChange={(e) => setBio(e.target.value)} />
        </div>
        <button type="submit">Add Author</button>
      </form>

      <ul className="list">
        {authors.map(author => (
          <li key={author._id} className="list-item">
            <div>
              <strong>{author.name}</strong> - {author.bio}
            </div>
            <button className="btn-delete" onClick={() => handleDelete(author._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
