import { useState } from 'react'

export default function TeamInfo(props) {
    const [currentPokemon, setPokemon] = useState(null);

    const pokemonInfo = (pokemon) => (
        <>
            <h2>{pokemon.name}</h2>
            <p>{pokemon.weight}</p>
        </>
    )

    return (
        <>
            {props.array.map((pokemon) => (
                <button key={pokemon.id} onClick={() => setPokemon(pokemon)}>
                    {pokemon.name}
                </button>
            ))}

            {currentPokemon && pokemonInfo(currentPokemon)}
        </>
    )
}