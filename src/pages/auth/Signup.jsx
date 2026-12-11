import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../components/auth/Auth.css";

export default function Signup() {
    const [passMatch, setPassMatch] = useState(true);
    const navigate = useNavigate();

    async function registUser(event) {
        event.preventDefault();

        //recebemos os dados do form
        const formData = new FormData(event.target);

        //fazemos as validações de frontend
        if (formData.get("password") !== formData.get("passwordConfirmation")) {
            setPassMatch(false);
            return;
        }

        //enviamos para a api para registar no servidor
        //criar o objecto
        const user = {
            name: formData.get("name"),
            email: formData.get("email"),
            password: formData.get("password"),
            termsAndConditions: true,
            role: "student",
        };


        //pedido à api
        try {
            const response = await fetch("http://localhost:3000/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user),
            });

            if (!response.ok) {
                throw new Error("Falha no registo");
            }

            navigate("/", { state: { message: "User adicionado com sucesso!" } });
        } catch (error) {
            console.error(error.message);
            // opcional: mostrar erro ao utilizador com um useState
        }

        
    }

     return (
        <form className="login-form" onSubmit={registUser}>
            <h2 className="mb-4">Registo</h2>
 
            <div className="control-row">
                <div className="control no-margin">
                    <label htmlFor="name">Nome</label>
                    <input id="name" type="text" name="name" />
                </div>
 
                <div className="control no-margin">
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" />
                </div>
 
                <div className="control no-margin">
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" name="password" />
                </div>
 
                <div className="control no-margin">
                    <label htmlFor="passwordConfirmation">Confirmar password</label>
                    <input
                        id="passwordConfirmation"
                        type="password"
                        name="passwordConfirmation"
                    />
                </div>
 
                {!passMatch && (
                    <div className="control-error">
                        <p>Atenção que as passwords não coincidem</p>
                    </div>
                )}
 
                <div className="control no-margin">
                    <input required id="terms" type="checkbox" name="terms" />
                    <label htmlFor="terms">Aceito os termos e condições</label>
                </div>
            </div>
 
            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    Registar
                </button>
            </div>
        </form>
    );
}