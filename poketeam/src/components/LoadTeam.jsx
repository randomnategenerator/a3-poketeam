export default function LoadTeam(props) {
    return (
        <>
        <ol>
            {props.array.map((pokemon) => (
                <li key={pokemon.id}>
                    {pokemon.name}
                </li>
            ))}
        </ol>
        </>
    )

}