import { useState } from "react";
import { Link } from "react-router-dom";
import ButtonComponent from "../components/ButtonComponent";
import { responsaveis, prendas } from "../data/gifts";
import "./Gifts.css";

export default function GiftsPage() {
    const [selectedPerson, setSelectedPerson] = useState();

    const giftsOfPerson = prendas.filter(
        (prenda) => prenda.responsavel === selectedPerson
    );

    return (
        <div className="gifts-page">
            <h2 className="text-center mt-0 mb-5">Prendas de Natal</h2>

            <div className="gifts-buttons">
                {responsaveis.map((responsavel) => (
                    <ButtonComponent
                        key={responsavel.id}
                        isActive={selectedPerson === responsavel.id}
                        functionForClick={() => setSelectedPerson(responsavel.id)}
                    >
                        {responsavel.nome}
                    </ButtonComponent>
                ))}
            </div>

            {selectedPerson && giftsOfPerson.length === 0 && (
                <p>Este responsável ainda não tem prendas atribuídas.</p>
            )}

            <div className="gifts-list">
                {/*lista de prendas */}
                {selectedPerson &&
                    giftsOfPerson.map((prenda) => (
                        <p key={prenda.id}>
                            <Link to={`/gift-detail/${prenda.id}`}>{prenda.nome}</Link>
                        </p>
                    ))}
            </div>
        </div>
    );
}