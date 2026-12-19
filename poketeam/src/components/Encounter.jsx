import { useState } from 'react'
import { useRef, useEffect } from 'react';
import anim from 'css-animation'
import pokeBall from '../assets/transparent_poke_ball_by_ace_zeroartic_df7u62z-fullview.png'
import catchSfx from '../assets/pokemon-catch.mp3'

export default function Encounter(props) {
    const [pokemon, encounterPokemon] = useState(null);
    const catchSuccess = useRef(null);
    const randomEncounter = async () => {
        const randomId = Math.floor(Math.random() * 1025) + 1
        const randomPokemonUrl = `${props.apiUrl}${randomId}`
        try {
            const response = await fetch(randomPokemonUrl, props.options)
            const pokemonData = await response.json()
            console.log(pokemonData)
            encounterPokemon(pokemonData)
        } catch (error) {
            console.log(error)
        }
        <>
        </>
    }

    const catchEmAll = () => {
        if (!pokemon) return;
        props.onCatch(pokemon);
        if (!catchSuccess.current) {
            catchSuccess.current = new Audio(catchSfx)
        }
        catchSuccess.current.currentTime = 0;
        catchSuccess.current.play()
        randomEncounter()

    }

    const encounterCheck = useRef(null)

    useEffect(() => {
        if (encounterCheck.current) {
            anim(encounterCheck.current, 'encounter', () => console.log('Animation complete'))
        }
    })

    const pokeBallCheck = useRef(null)

    useEffect(() => {
        if (pokeBallCheck.current) {
            anim(pokeBallCheck.current, 'encounter', () => console.log('Animation complete'))
        }
    })

    return (
        <>
            <button id="encounter" type='button' ref={encounterCheck} onClick={randomEncounter}>
                Encounter!
            </button>

            {pokemon && (
                <>
                    <h2>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
                    <img src={pokemon.sprites?.other?.home?.front_default}></img>
                    <button class="ball-button" ref={pokeBallCheck} onClick={catchEmAll}>
                        <img id="poke-ball" src={pokeBall}></img>
                    </button>
                </>
            )}
        </>

    )
}