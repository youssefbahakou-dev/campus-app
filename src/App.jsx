import { useState } from 'react'
import CarteAtelier from './components/CarteAtelier.jsx'
import Entete  from './components/Entete.jsx'
import PiedDePage from './components/PiedDePage.jsx'
import Inscription from './components/Inscription.jsx'
import RechercheEtCase from './components/RechercheEtCase.jsx'
import ListeInscriptions  from './components/ListeInscriptions.jsx'
import ateliers from '../ateliers.js'
import './App.css'

function App() {
  const [idSelectionne, setIdSelectionne] = useState(null);  
  const [search, setSearch] = useState('');  
  const [checked, setChecked] = useState(false);
  const [inscriptions, setInscriptions] = useState([]);

  const ateliersAvecPlacesRestantes = ateliers.map((atelier) => {
    const PlacesRestant = atelier.places - 
    inscriptions
    .filter(i => i.atelierId === atelier.id)
    .length 

    return {
      ...atelier,
      placesRestantes : PlacesRestant
    };
  });
  let FirstFiltredateliers = ateliersAvecPlacesRestantes
  if(checked){
    FirstFiltredateliers = ateliersAvecPlacesRestantes.filter(a => a.placesRestantes > 0)
  }
  const SecondFiltredateliers = FirstFiltredateliers.filter( a => a.titre.toLowerCase().includes(search.trim().toLowerCase()) || a.niveau.toLowerCase().includes(search.toLowerCase()) )

  function onChoisir(id){
    setIdSelectionne(id)
  }
  function annuler(){
    setIdSelectionne(null)
  }
  function ajouterInscription(nouvelleInscription) {
    setInscriptions([...inscriptions, nouvelleInscription]);
  }
  return(
    <main>
      <Entete ateliers={ateliers}/>
      <RechercheEtCase search={search} setSearch={setSearch} checked={checked} setChecked={setChecked}/>
        {
        SecondFiltredateliers.length === 0 
        ? 
        (<div className='aucunAtelier'><p>Aucun atelier trouvé</p></div>)
        :
        (
        <div className='CartesContainer'>
          {SecondFiltredateliers.map((atelier) =>
            (<CarteAtelier 
              key={atelier.id} 
              id={atelier.id} 
              titre={atelier.titre}
              niveau={atelier.niveau}
              places={atelier.places}
              onChoisir={onChoisir}
              idSelectionne={idSelectionne}
              placesRestantes={atelier.placesRestantes}
              />
            )
          )}
        </div>
        )
        }
      {idSelectionne && <Inscription atelier={ateliersAvecPlacesRestantes.find(atelier => atelier.id === idSelectionne)}
                                     annuler={annuler} 
                                     ajouterInscription={ajouterInscription}
                                     inscriptions={inscriptions}/>}
      <ListeInscriptions inscriptions={inscriptions}/>
      <PiedDePage/>
    </main>
  )
}

export default App
// Q1 Parce que chaque carte reçoit des valeurs différentes grâce aux props, même si elles utilisent le même composant.