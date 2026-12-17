import { useState } from 'react'
import CarteAtelier from './components/CarteAtelier.jsx'
import Entete  from './components/Entete.jsx'
import PiedDePage from './components/PiedDePage.jsx'
import ateliers from '../ateliers.js'
import './App.css'

function App() {
  const [index,setIndex] = useState(null)
  return(
    <main>
      <Entete/>
        <CarteAtelier/>
        <Inscription/>
      <PiedDePage/>
    </main>
  )
}

export default App
