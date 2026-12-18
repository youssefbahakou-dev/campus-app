import { useState } from 'react'

function Inscription({atelier,annuler}) {
  return(
    <div>
        <h3>hello</h3>
        <p>{atelier.titre}</p>
        <button onClick={()=>{annuler()}}>annuler l'insription</button>
    </div>
  )
}

export default Inscription ;
