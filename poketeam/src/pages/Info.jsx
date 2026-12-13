import TeamInfo from '../components/TeamInfo.jsx'

export default function Info(props) {
    return (
        <>
            <h1>Info</h1>
            <TeamInfo array={props.array} />
        </>
    )
}