import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [tags, setTags] = useState([]);
  
  const [title, setTitle] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const fetchData = async () => {
    try {
      const [booksRes, authorsRes, tagsRes] = await Promise.all([
        axios.get(`${API_URL}/books`),
        axios.get(`${API_URL}/authors`),
        axios.get(`${API_URL}/tags`)
      ]);
      setBooks(booksRes.data);
      setAuthors(authorsRes.data);
      setTags(tagsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!authorId) return alert('Please select an author');
    
    try {
      await axios.post(`${API_URL}/books`, { 
        title, 
        author: authorId, 
        tags: selectedTags 
      });
      setTitle('');
      setAuthorId('');
      setSelectedTags([]);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/books/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleTagChange = (e) => {
    const options = e.target.options;
    const value = [];
    for (let i = 0, l = options.length; i < l; i++) {
      if (options[i].selected) {
        value.push(options[i].value);
      }
    }
    setSelectedTags(value);
  };

  return (
    <div className="container">
      <h2>Manage Books</h2>
      
      <form onSubmit={handleSubmit} className="form-group">
        <div>
          <label>Title:</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        
        <div>
          <label>Author (One-to-Many):</label>
          <select value={authorId} onChange={(e) => setAuthorId(e.target.value)} required>
            <option value="" disabled>Select Author</option>
            {authors.map(a => (
              <option key={a._id} value={a._id}>{a.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Tags (Many-to-Many):</label>
          <select multiple value={selectedTags} onChange={handleTagChange} className="multi-select">
            {tags.map(t => (
              <option key={t._id} value={t._id}>{t.name}</option>
            ))}
          </select>
          <small>Hold Ctrl/Cmd to select multiple</small>
        </div>

        <button type="submit">Add Book</button>
      </form>

      <ul className="list">
        {books.map(book => (
          <li key={book._id} className="list-item">
            <div>
              <strong>{book.title}</strong>
              <div className="meta">
                Author: {book.author ? book.author.name : 'Unknown'}
              </div>
              <div className="meta tags">
                Tags: {book.tags && book.tags.map(t => (
                  <span key={t._id} className="badge">{t.name}</span>
                ))}
              </div>
            </div>
            <button className="btn-delete" onClick={() => handleDelete(book._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
