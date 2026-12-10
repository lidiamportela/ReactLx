import { useState, useEffect } from "react";
import "./RickAndMorty.css";

export default function RickAndMortyPage() {
    const [characters, setCharacters] = useState([]);

    useEffect(() => {
        fetch("https://rickandmortyapi.com/api/character")
            .then((response) => response.json())
            .then((resData) => {
                setCharacters(resData.results);
            });
    }, []);


    return (
        <section>
            <h2>Personagens de Rick and Morty</h2>

            {characters.length === 0 && <p>Ups, não temos personagens disponíveis</p>}

            {characters.length > 0 && (
                <ul className="rm-list">
                    {characters.map((item) => (
                        <li key={item.id} className="rm-item">
                            <img src={item.image} alt={item.name} />
                            <p>
                                <b>{item.name}:</b> {item.status}, {item.species}
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );

}