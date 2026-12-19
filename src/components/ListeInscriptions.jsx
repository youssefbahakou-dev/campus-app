function ListeInscriptions({ inscriptions }) {
    return (
        <div className="listeInscriptions">
            <h2>Liste des inscriptions</h2>

            {inscriptions.length === 0 ? (
                <p>Aucune inscription pour le moment.</p>
            ) : (
                <table border={1}>
                    <thead>
                        <tr>
                            <th>Titre</th>
                            <th>Nom</th>
                            <th>Email</th>
                            <th>ID Atelier</th>
                        </tr>
                    </thead>

                    <tbody>
                        {inscriptions.map((inscription) => (
                            <tr key={inscription.id}>
                                <td>{inscription.titre}</td>
                                <td>{inscription.nom}</td>
                                <td>{inscription.email}</td>
                                <td>{inscription.atelierId}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default ListeInscriptions;