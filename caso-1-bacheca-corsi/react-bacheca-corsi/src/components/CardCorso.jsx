function CardCorso({ titolo, docente, dettagli = [], prezzo = 0, nuovo = false }) {
  return (
    <article className="card-corso">
      {/* nuovo è un booleano: con && il badge viene mostrato solo se è true */}
      {nuovo === true && <span className="badge-nuovo">Nuovo</span>}

      <h2>{titolo}</h2>
      <p className="docente">con {docente}</p>

      <ul className="dettagli">
        {dettagli.map((dettaglio) => (
          <li key={dettaglio.id}>{dettaglio.testo}</li>
        ))}
      </ul>

      {/* Ternario perché ci sono due alternative: gratuito oppure prezzo in euro */}
      {prezzo === 0 ? (
        <p className="prezzo prezzo-gratis">Gratis</p>
      ) : (
        <p className="prezzo">{prezzo} €</p>
      )}
    </article>
  );
}

export default CardCorso;
