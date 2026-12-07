import { useParams, Link } from "react-router-dom";
import { prendas } from "../data/gifts";
import "./Gifts.css";

export default function GiftDetail() {

    //vai buscar o nº q está no endereço
    const { id } = useParams();

    const prenda = prendas.find((prenda) => String(prenda.id) === id);

    if (!prenda) {
        return (
            <div>
                <p>Erro: esta prenda não existe.</p>
                <Link to="/gifts">Voltar às prendas</Link>
            </div>
        );
    }

    return (
        <div className="gift-detail">
            <h2>{prenda.nome}</h2>
            <p>Para: {prenda.destinatario}</p>
            <p>Preço: {prenda.preco}€</p>
            <p>Loja: {prenda.loja}</p>
            <p>{prenda.detalhes}</p>
            <Link to="/gifts">Voltar às prendas</Link>
        </div>
    );
}