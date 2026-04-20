import { useSelector } from 'react-redux'
import './header.css'

export default function Header() {
    const teams = useSelector(state => state.game.teams)
    console.log(teams)
    return (
        <div className='header'>
            {teams.map((team) => (
                <div className='headerContainer'>
                    <h2>{team.name}</h2>
                    <div className='score'>
                        <h3 >{team.score}</h3>
                    </div>
                </div>

            ))}
        </div>
    )
}