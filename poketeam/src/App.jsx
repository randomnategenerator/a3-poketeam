import { useState } from 'react'
import {Routes, Route, NavLink} from 'react-router'
import Catch from './pages/Catch.jsx'
import Team from './pages/Team.jsx'
import Info from './pages/Info.jsx'
import Header from './components/Header.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <nav>
      <Header title='PokeTeam' />
      <NavLink to="/">Catch</NavLink>
      <NavLink to="/team">Team</NavLink>
      <NavLink to="/info">Info</NavLink>
    </nav>
    <main>
      <Routes>
        <Route path='/' element={<Catch />} />
        <Route path='/team' element={<Team />} />
        <Route path='/info' element={<Info />} />
      </Routes>
    </main>
    </>
  )
}

export default App
