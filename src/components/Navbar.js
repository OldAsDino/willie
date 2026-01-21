import "./NavbarStyles.css"
import {FaBars, FaTimes} from "react-icons/fa"
import React, {useState, useEffect} from 'react'
import {Link, useLocation} from "react-router-dom"

const Navbar = () => {
  const [click,setClick] = useState(false);
  const handleClick = () => setClick(!click);

  const [color,setColor] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const changeColor = () => {
      if (window.scrollY >= 100) {
        setColor(true);
      } else {
        setColor(false);
      }
    };

    // Force background on specific routes (About page)
    if (location.pathname === "/about") {
      setColor(true);
    }

    window.addEventListener("scroll", changeColor);
    return () => window.removeEventListener("scroll", changeColor);
  }, [location]);
  return (
    <div className={color? "header header-bg" : "header"}>
      <Link to ="/">
      <h1>Portfolio</h1>
      </Link>
      <ul className={click ? "nav-menu active" : "nav-menu"}>
        <li>
            <Link to="/"> Home</Link>
        </li>
        
        <li>
            <Link to="/about"> About</Link>
        </li>
        
        <li>
            <Link to="/project"> Project</Link>
        </li>
    
        <li>
            <Link to="/contact"> Contact</Link>
        </li>
      </ul>
      <div className="hamburger" onClick={handleClick}>
        {click ?(
          <FaTimes size={20} style={{color: "white"}}/>
        ) :(
        <FaBars size={20} style={{color: "white"}}/>)}
        </div>
    </div>
  )
}

export default Navbar
