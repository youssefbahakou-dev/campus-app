import { useState } from 'react'
import FormulaireInscription from '../components/FormulaireInscription.jsx'
function Inscription({atelier,annuler,ajouterInscription,inscriptions}) {
  
  return(
    <div className='inscription'>
        <h1>{atelier.titre}</h1>
        <button onClick={()=>{annuler()}}>annuler l'insription</button>
        <FormulaireInscription atelier={atelier} 
                          ajouterInscription={ajouterInscription}
                          inscriptions={inscriptions}
                          annuler={annuler}
        />
    </div>
  )
}

export default Inscription ;
