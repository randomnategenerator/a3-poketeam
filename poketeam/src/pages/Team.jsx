import LoadTeam from '../components/LoadTeam.jsx'

export default function Team(props) {
    return (
        <>
            <h1>Team</h1>
            <LoadTeam array={props.array} />
        </>
    )
}