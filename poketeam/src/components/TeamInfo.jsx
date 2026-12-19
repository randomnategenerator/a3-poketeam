import { useState } from 'react'
import { useRef, useEffect } from 'react';
import anim from 'css-animation';

export default function TeamInfo(props) {
    const [currentPokemon, setPokemon] = useState(null);
    const pokemonCry = useRef(null)

    const pokemonSound = (pokemon) => {
        const pokemonCryUrl = pokemon.cries?.latest;

        if (pokemonCry.current) {
            pokemonCry.current.pause()
        }
        pokemonCry.current = new Audio(pokemonCryUrl)
        pokemonCry.current.play()
    }

    const pokemonInfo = (pokemon) => (
        <>
            <button className="ball-button" id="pokemon-image" ref={(el) => {
                if (el) {
                    anim(el, 'encounter', () => console.log('Animation complete'))
                }
            }} onClick={() => pokemonSound(pokemon)}>
                <img src={pokemon.sprites?.other?.['official-artwork']?.front_default}></img>
            </button>
            <h2>#{pokemon.id}: {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
            <h3>Abilities: </h3>
            <ul>
                {pokemon.abilities.map((ability, index) => (
                    <li key={index}>
                        {ability.ability.name.charAt(0).toUpperCase() + ability.ability.name.slice(1)}
                    </li>
                ))
                }
            </ul>
        </>
    )

    return (
        <>
            {props.array.map((pokemon) => (
                <button key={pokemon.id} onClick={() => setPokemon(pokemon)}>
                    {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                </button>
            ))}

            <div id="team-div">
                {currentPokemon && pokemonInfo(currentPokemon)}
            </div>
        </>
    )
}