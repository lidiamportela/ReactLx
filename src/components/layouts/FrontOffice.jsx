import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./FrontOffice.css";


const links = [
  { to: "/", label: "Início" },
  { to: "/content", label: "Conteúdos" },
  { to: "/courses", label: "Cursos" },
  { to: "/gifts", label: "Prendas de Natal" },
  { to: "/rick-and-morty", label: "Rick and Morty" },
  { to: "/Holidays", label: "Holidays" },
  // { to: "/registo", label: "Signup" },
  { to: "/add-place", label: "AddPlace" },
  // { to: "/login", label: "Login" },

];

export default function FrontOffice() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { state: { message: "Sessão terminada. Até breve! 👋" } });
  }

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

          {!user && (
            <NavLink to="/login" end>
              Login
            </NavLink>
          )}

          {user && <button onClick={handleLogout}>Logout</button>}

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
