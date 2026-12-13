import { Link, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext";


export default function Homepage() {

    const location = useLocation();
    const navigate = useNavigate();
    const message = location.state?.message
    const { logout, user } = useAuth();

    function handleLogout() {
        logout();
        navigate("/", { state: { message: "Sessão terminada. Até breve! 👋" } });
    }

    return (

        <div>
            {message && <div>{message}</div>}
            {/* <h6>As minhas funcionalidades</h6><br /> */}
            <h2>Bem vindo à pagina de React! ✨</h2>

            <Link to="/courses">Cursos</Link> <br />
            {/* Criar uma página Prendas de Natal acessível através de um link na HomePage. */}
            <Link to="/gifts">Prendas de Natal</Link> <br />
            {!user ? (
                <div>
                    <Link to="/login">Login</Link> <br />
                </div>
            ) : (
                <div>
                    {
                        user.role === 'student' &&
                        <div>
                            <Link to="/content">Conteúdo</Link><br />
                        </div>
                    }
                    <button onClick={handleLogout}>Logout</button>                
                </div>
            )
            }
        </div >
    );
}



