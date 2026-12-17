import { useState } from 'react'

function Entete({ateliers}) {
  return(
    <header>
        <h1>Campus Ateliers</h1>
        <p><strong>le nombre d’ateliers est :</strong>{ateliers.length}</p>
    </header>
  )
}

export default Entete
