import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 760);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 760);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navbarStyle = {
    width: "100%",
    background: "#0a192f",
    color: "white",
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 999,
  };

  const containerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
  };

  const logoStyle = {
    fontSize: "20px",
    fontWeight: "bold",
  };

  const hamburgerStyle = {
    fontSize: "28px",
    cursor: "pointer",
    userSelect: "none",
  };

  const menuStyle = {
    background: "#112240",
    listStyle: "none",
    padding: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  };

  const desktopMenuStyle = {
    display: "flex",
    gap: "25px",
    listStyle: "none",
    fontSize: "18px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
  };

  return (
    <nav style={navbarStyle}>
      <div style={containerStyle}>
        {/* Logo */}
        <h1 style={logoStyle}>MyPortfolio</h1>

        {/* Desktop Menu (only if screen > 760px) */}
        {!isMobile && (
          <ul style={desktopMenuStyle}>
            <li><a href="#home" style={linkStyle}>Home</a></li>
            <li><a href="#about" style={linkStyle}>About</a></li>
            <li><a href="#skills" style={linkStyle}>Skills</a></li>
            <li><a href="#projects" style={linkStyle}>Projects</a></li>
            <li><a href="#experience" style={linkStyle}>Experience</a></li>
            <li><a href="#contact" style={linkStyle}>Contact</a></li>
          </ul>
        )}

        {/* Mobile Hamburger Icon (only if screen <= 760px) */}
        {isMobile && (
          <span style={hamburgerStyle} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "✖" : "☰"}
          </span>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobile && isOpen && (
        <ul style={menuStyle}>
          <li><a href="#home" style={linkStyle} onClick={() => setIsOpen(false)}>Home</a></li>
          <li><a href="#about" style={linkStyle} onClick={() => setIsOpen(false)}>About</a></li>
          <li><a href="#skills" style={linkStyle} onClick={() => setIsOpen(false)}>Skills</a></li>
          <li><a href="#projects" style={linkStyle} onClick={() => setIsOpen(false)}>Projects</a></li>
          <li><a href="#experience" style={linkStyle} onClick={() => setIsOpen(false)}>Experience</a></li>
          <li><a href="#contact" style={linkStyle} onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
