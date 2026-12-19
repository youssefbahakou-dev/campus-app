import { useState } from 'react'

function CarteAtelier(
    {id,titre,niveau,places,onChoisir,idSelectionne,placesRestantes}
) {
  return(
    <section className={id === idSelectionne ? "carteSelectionnee" : "carte"}>
      <h3>{titre}</h3>
      <p>{niveau}</p>
      <p>{places}</p>
      <p><strong>les places libres :</strong>{placesRestantes}</p>
      {placesRestantes <= 0 
      ? (
      <span style={{'color' : 'red'}}>Complet</span>
      ) 
      : 
      (
      placesRestantes === 1 
      ?
      (<span style={{'color' : 'green'}}>Dernière place</span>)
      :
      (<span style={{'color' : 'green'}}>Disponible</span>)
      )}
      <br />
      <button 
      onClick={()=>{onChoisir(id)}} 
      disabled={placesRestantes <= 0}
      className={placesRestantes <=0 ? 'disabled' : 'notdisabled'}>Inscrire</button>
    </section>
  )
}

export default CarteAtelier
