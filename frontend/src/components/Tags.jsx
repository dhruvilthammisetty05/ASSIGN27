import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Tags() {
  const [tags, setTags] = useState([]);
  const [name, setName] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const fetchTags = async () => {
    try {
      const res = await axios.get(`${API_URL}/tags`);
      setTags(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/tags`, { name });
      setName('');
      fetchTags();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/tags/${id}`);
      fetchTags();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h2>Manage Tags</h2>
      
      <form onSubmit={handleSubmit} className="form-group">
        <div>
          <label>Tag Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <button type="submit">Add Tag</button>
      </form>

      <ul className="list">
        {tags.map(tag => (
          <li key={tag._id} className="list-item">
            <span>{tag.name}</span>
            <button className="btn-delete" onClick={() => handleDelete(tag._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
