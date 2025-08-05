import "./Navbar.css";
import logo from "../../assets/brand-logo.png";
import isoicon from "../../assets/isoicon.png";
import tigericon from "../../assets/tigericon.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Royle Logo" className="logo" />
      </div>

      <div className="navbar-center">
        <a href="#">Industrial wire & cable machinery</a>
        <a href="#">Enablement</a>
        <a href="#">Component</a>
        <a href="#">Royle</a>
        <a href="#">Knowledge Hub</a>
      </div>

      <div className="navbar-right">
        <img src={isoicon} alt="ISO" className="icon" />
        <img src={tigericon} alt="tiger" className="icon" />
      </div>
    </nav>
  );
};

export default Navbar;
