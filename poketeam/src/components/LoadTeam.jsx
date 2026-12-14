import { useState, useEffect } from 'react';

// https://gist.github.com/apaleslimghost/0d25ec801ca4fc43317bcff298af43c3#file-pokemon-type-colours-js
const colours = {
    normal: '#A8A77A',
    fire: '#EE8130',
    water: '#6390F0',
    electric: '#F7D02C',
    grass: '#7AC74C',
    ice: '#96D9D6',
    fighting: '#C22E28',
    poison: '#A33EA1',
    ground: '#E2BF65',
    flying: '#A98FF3',
    psychic: '#F95587',
    bug: '#A6B91A',
    rock: '#B6A136',
    ghost: '#735797',
    dragon: '#6F35FC',
    dark: '#705746',
    steel: '#B7B7CE',
    fairy: '#D685AD',
};

export default function LoadTeam(props) {
    const [isLeader, setLeader] = useState(null);
    const teamDiv = document.querySelector('#team');

    useEffect(() => {
        localStorage.setItem('pokemonLeader', JSON.stringify(isLeader));
        const leader = props.array.find((p) => p.id === isLeader);
        const type = leader?.types?.[0]?.type?.name;
        teamDiv.style.backgroundColor = type ? colours[type] : '';

        return () => {
            teamDiv.style.backgroundColor = '';
        }
    }, [isLeader]);

    const changeLeader = (id) => {
        setLeader((previousLeader) => (previousLeader === id ? null : id));
    }

    return (
        <>
            <div id='team'>
                <ol>
                    {props.array.map((pokemon) => (
                        <li key={pokemon.id}>
                            <img src={pokemon.sprites.front_default}></img>
                            <h2>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
                            <input type='checkbox' checked={isLeader === pokemon.id} onChange={() => changeLeader(pokemon.id)} id={'leader-${pokemon.id}'} name='leader' />
                            <label for="leader">Leader?</label>
                        </li>
                    ))}
                </ol>
            </div>
        </>
    )

}