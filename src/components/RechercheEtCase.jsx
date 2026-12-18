import { useState } from 'react'

function RechercheEtCase({search,setSearch,checked,setChecked}) {
  return(
    <div>
        <label htmlFor="checkbox" >Places disponibles uniquement</label>
        <input type="checkbox"
               id='checkbox'
               checked={checked}
               onChange={(e)=>{setChecked(e.target.checked)}}
        />
        <br /><br />
        <label htmlFor="search">champ de recherche :</label>
        <input type="search"
               id='search' 
               placeholder='titre ou niveau ..'
               value={search}
               onChange={(e)=>{setSearch(e.target.value)}} 
        />
    </div>
  )
}

export default RechercheEtCase
