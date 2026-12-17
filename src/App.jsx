import { useState } from 'react'
import CarteAtelier from './components/CarteAtelier.jsx'
import Entete  from './components/Entete.jsx'
import PiedDePage from './components/PiedDePage.jsx'
import Inscription from './components/Inscription.jsx'
import ateliers from '../ateliers.js'
import './App.css'

function App() {
  const [idSelectionne, setIdSelectionne] = useState(null);  
  function onChoisir(id){
    setIdSelectionne(id)
  }
  function annuler(x){
    setIdSelectionne(x)
  }
  return(
    <main>
      <Entete ateliers={ateliers}/>
      <div className='CartesContainer'>
        {ateliers.map((atelier) =>
          (<CarteAtelier 
            key={atelier.id} 
            id={atelier.id} 
            titre={atelier.titre}
            niveau={atelier.niveau}
            places={atelier.places}
            onChoisir={onChoisir}
            idSelectionne={idSelectionne}
            />
          )
        )}
      </div>
      {idSelectionne && <Inscription atelier={ateliers.find(atelier => atelier.id === idSelectionne)}
                                      annuler={annuler}/>}
      <PiedDePage/>
    </main>
  )
}

export default App
// Q1 Parce que chaque carte reçoit des valeurs différentes grâce aux props, même si elles utilisent le même composant.