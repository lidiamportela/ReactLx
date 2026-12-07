import { useState } from "react";
import { Link } from "react-router-dom";
import ButtonComponent from "../components/ButtonComponent";
import { responsaveis, prendas } from "../data/gifts";

export default function GiftsPage() {
  const [selectedPerson, setSelectedPerson] = useState();

  const giftsOfPerson = prendas.filter(
    (prenda) => prenda.responsavel === selectedPerson
  );

  return (
    <div>
      <h2>Prendas de Natal</h2>

      {responsaveis.map((responsavel) => (
        <ButtonComponent
          key={responsavel.id}
          isActive={selectedPerson === responsavel.id}
          functionForClick={() => setSelectedPerson(responsavel.id)}
        >
          {responsavel.nome}
        </ButtonComponent>
      ))}

      {selectedPerson && giftsOfPerson.length === 0 && (
        <p>Este responsável ainda não tem prendas atribuídas.</p>
      )}

      {/*lista de prendas */}
      {selectedPerson &&
        giftsOfPerson.map((prenda) => (
          <p key={prenda.id}>
            <Link to={`/gift-detail/${prenda.id}`}>{prenda.nome}</Link>
          </p>
        ))}
    </div>
  );
}