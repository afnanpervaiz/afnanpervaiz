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

  const linkStyle = (id) => ({
    color: "white",
    textDecoration: "none",
    padding: "8px 15px",
    borderTop: id === "home" ? "2px solid crimson" : "2px solid transparent",
    borderBottom: id === "home" ? "2px solid crimson" : "2px solid transparent",
    background: id === "home" ? "crimson" : "transparent",
    borderRadius: "5px",
    transition: "0.3s",
  });

  const linkHoverStyle = {
    background: "crimson",
    borderTop: "2px solid crimson",
    borderBottom: "2px solid crimson",
    borderRadius: "5px",
  };

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav style={navbarStyle}>
      <div style={containerStyle}>
        {/* Logo */}
        <h1 style={logoStyle}>MyPortfolio</h1>

        {/* Desktop Menu */}
        {!isMobile && (
          <ul style={desktopMenuStyle}>
            {menuItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  style={linkStyle(item.id)}
                  onMouseEnter={(e) => {
                    if (item.id !== "home") {
                      Object.assign(e.target.style, linkHoverStyle);
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (item.id !== "home") {
                      Object.assign(e.target.style, linkStyle(item.id));
                    }
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Mobile Hamburger */}
        {isMobile && (
          <span style={hamburgerStyle} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "✖" : "☰"}
          </span>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobile && isOpen && (
        <ul style={menuStyle}>
          {menuItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                style={linkStyle(item.id)}
                onMouseEnter={(e) => {
                  if (item.id !== "home") {
                    Object.assign(e.target.style, linkHoverStyle);
                  }
                }}
                onMouseLeave={(e) => {
                  if (item.id !== "home") {
                    Object.assign(e.target.style, linkStyle(item.id));
                  }
                }}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
