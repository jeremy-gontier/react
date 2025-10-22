interface Pokemon {
  name: string;
  imgSrc?: string;
}

interface PokemonProps {
  pokemon: Pokemon;
}

function PokemonCard({ pokemon }: PokemonProps) {
  return (
    <figure>
      {pokemon.imgSrc !== undefined ? (
        <img src={pokemon.imgSrc} alt={pokemon.name} />
      ) : (
        <p>???</p>
      )}
      <figcaption>{pokemon.name}</figcaption>
    </figure>
  );
}

export default PokemonCard;
