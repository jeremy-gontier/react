import PokemonCard from "./components/PokemonCard";
import { useState } from "react";

const pokemonList = [
  {
    name: "bulbasaur",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
  },
  {
    name: "mew",
  },
];

function App() {
  const [PokemonName, setPokemonName] = useState("bulbasaur");
  const choix = pokemonList.findIndex((p) => p.name === PokemonName);

  return (
    <div>
      <button type="button" onClick={() => setPokemonName("mew")}>
        mew
      </button>
      <button type="button" onClick={() => setPokemonName("bulbasaur")}>
        bulbasaur
      </button>

      <PokemonCard pokemon={pokemonList[choix]} />
    </div>
  );
}

export default App;
