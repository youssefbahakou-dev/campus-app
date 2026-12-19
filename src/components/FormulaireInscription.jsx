import { useState } from 'react'
import Chrono from './Chrono.jsx';
function FormulaireInscription({atelier,ajouterInscription,inscriptions,annuler}) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [confirmation, setConfirmation] = useState(false);
  const [erreurs, setErreurs] = useState({
    nom: "",
    email: "",
    confirmation: "",
    places: "",
    doublon: ""
  });
  const inscriptionsAtelier = inscriptions.filter(
        i => i.atelierId === atelier.id
  );
  const placesRestantes = atelier.places - inscriptionsAtelier.length;
  function handleSubmit(e) {
    e.preventDefault();
    setErreurs({
        nom: nom.trim().length < 2
            ? "Le nom doit contenir au moins 2 caractères"
            : "",

        email: email.trim() === ""
            ? "L'email est obligatoire"
            : "",

        confirmation: !confirmation
            ? "Vous devez confirmer votre participation"
            : ""
    });
    if (nom.trim().length < 2 || email.trim() === "" || !confirmation) {
        return;
    }
    if (placesRestantes <= 0) {
      setErreurs({...erreurs, places: "Il n'y a plus de places disponibles"});
      return;
    }
    if (inscriptionsAtelier.some(
        i => i.email.trim().toLowerCase() === email.trim().toLowerCase()
    )){
      setErreurs({...erreurs, doublon: "Cet email est déjà inscrit à cet atelier"});
      return;
    }
    const newInscription = { 
      id: crypto.randomUUID(),
      atelierId: atelier.id,
      nom: nom.trim(),
      email: email.trim(),
      titre : atelier.titre
    }
    ajouterInscription(newInscription)
    annuler()

  }

  return(
    <form action="" onSubmit={handleSubmit}>
      <h2>Inscription à l'atelier</h2>
      <p>Atelier sélectionné : {atelier.titre}</p>
      <Chrono/>
      <div>
        <label htmlFor="nom">Nom :</label>
        <input
          type="text"
          id="nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <p>{erreurs.nom}</p>
      </div>
      <div>
        <label htmlFor="email">Email :</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <p>{erreurs.email}</p>

      </div>
      <div>
        <input
          type="checkbox"
          id="confirmation"
          checked={confirmation}
          onChange={(e) => setConfirmation(e.target.checked)}
        />
        <label htmlFor="confirmation">
          Je confirme ma participation
        </label>
        <p>{erreurs.confirmation}</p>
        <p>{erreurs.places}</p>
        <p>{erreurs.doublon}</p>
      </div>
      <button type="submit">S'inscrire</button>
    </form>
  )
}

export default FormulaireInscription
