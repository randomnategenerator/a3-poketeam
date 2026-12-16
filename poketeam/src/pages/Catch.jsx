import Encounter from '../components/Encounter.jsx'

export default function Catch(props) {
    return (
        <>
            <h1>Catch</h1>
            <Encounter array={props.array} caught={props.caught} onCatch={props.onCatch} apiUrl={props.apiUrl} options={props.options} />
        </>
    )
}