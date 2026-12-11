import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/auth/Auth.css";

//imagens q existem na pasta images -bknd
const images = [
    "no-photo-magnific.jpg", 
    "african-savanna.jpg",
    "amazon-river.jpg",
    "caribbean-beach.jpg",
    "desert-dunes.jpg",
    "forest-waterfall.jpg",
    "grand-canyon.jpg",
    "great-barrier-reef.jpg",
    "japanese-temple.jpg",
    "kerala-backwaters.jpg",
    "machu-picchu.jpg",
    "majestic-mountains.jpg",
    "northern-lights.jpg",
    "parisian-streets.jpg",
    "rainforest.jpg",
    "ruins.jpg",
    "taj-mahal.jpg",
    "venetian-canals.jpg",
    "victoria-falls.jpg",
];

export default function AddPlace() {
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function registPlace(event) {
        event.preventDefault();

        //recebemos os dados do form
        const formData = new FormData(event.target);


        //criar o objecto (o id é criado no servidor)
        const place = {
            title: formData.get("title"),
            image: {
                src: formData.get("image"),
                alt: formData.get("alt"),
            },
        };

        //pedido à api
        try {
            const response = await fetch("http://localhost:3000/add-places", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(place),
            });

            if (!response.ok) {
                throw new Error("Falha ao adicionar o lugar");
            }

            navigate("/Holidays");
        } catch (err) {
            console.error(err.message);
            setError(err.message);
        }
    }

    return (
        <form className="login-form" onSubmit={registPlace}>
            <h2 className="mb-4">Novo lugar</h2>

            <div className="control-row">
                <div className="control no-margin">
                    <label htmlFor="title">Título</label>
                    <input required id="title" type="text" name="title" />
                </div>

                <div className="control no-margin">
                    <label htmlFor="image">Imagem</label>
                    <select required id="image" name="image" defaultValue="no-photo-magnific.jpg">
                        {images.map((img) => (
                            <option key={img} value={img}>
                                {img}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="control no-margin">
                    <label htmlFor="alt">Descrição da imagem</label>
                    <input required id="alt" type="text" name="alt" />
                </div>

                {error && (
                    <div className="control-error">
                        <p>{error}</p>
                    </div>
                )}
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    Adicionar lugar
                </button>
            </div>
        </form>
    );
}