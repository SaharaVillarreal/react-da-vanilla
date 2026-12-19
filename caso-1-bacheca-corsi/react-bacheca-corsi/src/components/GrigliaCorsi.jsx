import CardCorso from './CardCorso.jsx';

function GrigliaCorsi({ elencoCorsi = [] }) {
  return (
    <main className="griglia-corsi">
      {/* key={corso.id} usa l'id stabile dei dati, mai l'indice dell'array */}
      {elencoCorsi.map((corso) => (
        <CardCorso
          key={corso.id}
          titolo={corso.titolo}
          docente={corso.docente}
          dettagli={corso.dettagli}
          prezzo={corso.prezzo}
          nuovo={corso.nuovo}
        />
      ))}
    </main>
  );
}

export default GrigliaCorsi;
