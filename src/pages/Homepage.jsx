import { Link, useLocation } from "react-router-dom"
import Login from "../components/auth/Login";
import FirstComponent from "../components/FirstComponent";

export default function Homepage(){

    const location = useLocation();
    const message= location.state?.message


    return <div>
        {message && <div>{message}</div>}
        
        {/* <h6>As minhas funcionalidades</h6> <br />
        <Link to="/content">Conteúdo</Link> <br />
        <Link to="/courses">Cursos</Link> <br />
        <Link to="/gifts">Prendas de Natal</Link> <br /> */}

        <Login user="Lidia" />
        <FirstComponent />

    </div>
}
 