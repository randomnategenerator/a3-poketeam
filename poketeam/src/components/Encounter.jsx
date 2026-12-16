import { useState } from 'react'
import { useRef } from 'react';
import pokeBall from '../assets/transparent_poke_ball_by_ace_zeroartic_df7u62z-fullview.png'
import catchSfx from '../assets/pokemon-catch.mp3'

export default function Encounter(props) {
    const randomEncounter = () => props.array[Math.floor(Math.random() * props.array.length)]
    const [pokemon, encounterPokemon] = useState(randomEncounter);

    const catchSuccess = useRef(null);
    const catchEmAll = () => {
        props.onCatch(pokemon);
        encounterPokemon(randomEncounter);
        if (!catchSuccess.current) {
            catchSuccess.current = new Audio(catchSfx)
        }
        catchSuccess.current.currentTime = 0;
        catchSuccess.current.play()

    }

    return (
        <>
        <button id="encounter" onClick={() => encounterPokemon(randomEncounter)}>
            Encounter!
        </button>
        <h2>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
        <img src={pokemon.sprites.other.home.front_default}></img>
        <button class="ball-button" onClick={catchEmAll}>
            <img id="poke-ball" src={pokeBall}></img>
        </button>
        </>

    )
}