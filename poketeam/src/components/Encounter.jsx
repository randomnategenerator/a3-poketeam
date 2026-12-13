import { useState } from 'react'

export default function Encounter(props) {
    const randomEncounter = () => props.array[Math.floor(Math.random() * props.array.length)]
    const [pokemon, encounterPokemon] = useState(randomEncounter);
    return (
        <>
        <p>{pokemon.name}</p>
        <button onClick={() => encounterPokemon(randomEncounter)}>
            Encounter!
        </button>
        </>

    )
}