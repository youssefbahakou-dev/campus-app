import { useState } from 'react'

function CarteAtelier(
    {id,titre,niveau,places,onChoisir,idSelectionne}
) {
  return(
    <section className={id === idSelectionne ? "carteSelectionnee" : "carte"}>
      <h3>{titre}</h3>
      <p>{niveau}</p>
      {places === 0 ? <p style={{'color' : 'red'}}>complet</p> : places === 1 ? <p style={{'color' : 'green'}}>Derniere place</p> : <p>{places}</p> }
      <button 
      onClick={()=>{onChoisir(id)}} 
      disabled={places === 0}
      className={places===0 ? 'disabled' : 'notdisabled'}>Inscrire</button>
    </section>
  )
}

export default CarteAtelier
