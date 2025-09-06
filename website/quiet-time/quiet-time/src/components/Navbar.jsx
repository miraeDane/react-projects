// Navbar.jsx
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#prayer">Prayer Request</a></li>
      </ul>
      <a className="verse">Verse of the Day</a>
    </nav>
  );
}

export default Navbar;
