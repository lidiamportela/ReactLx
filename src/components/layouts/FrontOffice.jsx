import { NavLink, Outlet } from "react-router-dom";
import "./FrontOffice.css";

const links = [
  { to: "/", label: "Início" },
  { to: "/content", label: "Conteúdos" },
  { to: "/courses", label: "Cursos" },
  { to: "/gifts", label: "Prendas de Natal" },
  { to: "/rick-and-morty", label: "Rick and Morty" },
  { to: "/Holidays", label: "Holidays" },
  { to: "/registo", label: "Signup" },
  { to: "/add-place", label: "AddPlace" },

];

export default function FrontOffice() {
  return (
    <>
      <nav className="navbar-layout">
        <span className="brand">Aprender React</span>

        <div>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end>
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="main-layout">
        <Outlet />
      </main>

      <footer className="footer-layout">
        <p>© 2026 Lídia · CESAE</p>
      </footer>
    </>
  );
}
 