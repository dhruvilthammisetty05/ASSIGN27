import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Tags } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <BookOpen className="icon" />
        Library Demo
      </div>
      <ul className="nav-links">
        <li>
          <Link to="/"><BookOpen className="icon-sm"/> Books</Link>
        </li>
        <li>
          <Link to="/authors"><Users className="icon-sm"/> Authors</Link>
        </li>
        <li>
          <Link to="/tags"><Tags className="icon-sm"/> Tags</Link>
        </li>
      </ul>
    </nav>
  );
}
