
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState("Home");

  const navigation = [
    "Home",
    "About",
    "Projects",
    "My Toolkit",
    "Contact",
  ];

  const getPath = (item: string) => {
    if (item === "Home") return "/";
    if (item === "About") return "/about";
    if (item === "Projects") return "/#projects";
    if (item === "My Toolkit") return "/#toolkit";

    return `/#${item.toLowerCase().replaceAll(" ", "-")}`;
  };

  // Scroll to the requested section when navigating via a hash
  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const sectionId = location.hash.slice(1);

      const timeout = setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);

      return () => clearTimeout(timeout);
    }
  }, [location.pathname, location.hash]);

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">✿</span>
        jessie's world
      </Link>

      <nav className="nav-links">
        {navigation.map((item) => {
          const isActive =
            item === "Home"
              ? location.pathname === "/" &&
                !location.hash &&
                activeMenu === "Home"
              : item === "About"
                ? location.pathname === "/about"
                : item === "Projects"
                  ? location.pathname === "/" &&
                    location.hash === "#projects"
                  : item === "My Toolkit"
                    ? location.pathname === "/" &&
                      location.hash === "#toolkit"
                    : location.pathname === "/" &&
                      location.hash === "#contact";

          return (
            <Link
              key={item}
              to={getPath(item)}
              className={isActive ? "nav-link active" : "nav-link"}
              onClick={() => setActiveMenu(item)}
            >
              {item}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
