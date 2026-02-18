const pokeApi = (pokemonId) => `https://pokeapi.co/api/v2/pokemon/${pokemonId}`;
const writeOnFile = (content) =>
  Deno.writeTextFileSync("./pokemons.json", content);

const remainingAttributes = (res) =>
  res.stats.reduce(
    (data, { base_stat, stat }) => {
      return { ...data, [stat.name]: base_stat };
    },
    {},
  );

const createPokemon = (res) => {
  const pokemon = {};
  pokemon.name = res.name;
  pokemon.image = res.sprites.other["official-artwork"]["front_default"];
  pokemon.types = res.types.map((slot) => slot.type.name);
  pokemon.attributes = {};
  pokemon.attributes.weight = res.weight;
  pokemon.attributes.base_xp = res.base_experience;
  const remaining_attributes = remainingAttributes(res);
  pokemon.attributes = { ...pokemon.attributes, ...remaining_attributes };
  return pokemon;
};

const fetchPokemon = async () => {
  const pokemons = [];

  for (let id = 1; id <= 1025; id++) {
    const api = pokeApi(id);
    const response = await fetch(api);
    const res = await response.json();
    const pokemon = createPokemon(res);
    pokemons.push(pokemon);
    console.log(pokemon);
  }

  writeOnFile(JSON.stringify(pokemons));
};

await fetchPokemon();
