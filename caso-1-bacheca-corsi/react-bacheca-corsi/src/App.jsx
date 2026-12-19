import { elencoCorsi } from './dati/corsi.js';
import Intestazione from './components/Intestazione.jsx';
import GrigliaCorsi from './components/GrigliaCorsi.jsx';
import PiePagina from './components/PiePagina.jsx';

function App() {
  return (
    <>
      <Intestazione
        titolo="La bacheca dei corsi"
        sottotitolo="I corsi serali della biblioteca civica, da gennaio a marzo."
      />
      <GrigliaCorsi elencoCorsi={elencoCorsi} />
      <PiePagina testo="Iscrizioni allo sportello della biblioteca, dal lunedì al venerdì." />
    </>
  );
}

export default App;
