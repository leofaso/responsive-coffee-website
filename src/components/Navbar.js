import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <ul>
        <li><a href="#hero" className="nav-title">Home</a></li>
        <li><a href="#menu"  className="nav-title">Menu</a></li>
        <li><a href="#contact"  className="nav-title">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;