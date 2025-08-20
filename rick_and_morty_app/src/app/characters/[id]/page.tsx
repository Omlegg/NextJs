import Link from "next/link";

interface LocationRef {
    name: string;
    url: string;
  }
  
  interface Episode {
    id: number;
    name: string;
    episode: string;
  }
  
  interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;
    origin: LocationRef;
    location: LocationRef;
    image: string;
    episode: string[]; // URLs
    url: string;
    created: string;
  }
  
  export default async function CharacterPage({ params }: { params: { id: number } }) {
    // Fetch character data
    const res = await fetch(`https://rickandmortyapi.com/api/character/${params.id}`);
    const character: Character = await res.json();
  
    if (!character) return <p>No character found</p>;
  
    // Fetch episode data in parallel
    const episodesData = await Promise.all(
      character.episode.map(async (episodeUrl) => {
        const epRes = await fetch(episodeUrl);
        return epRes.json() as Promise<Episode>;
      })
    );
  
    return (
      <div className="p-6 max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0">
          <img
            src={character.image}
            alt={character.name}
            className="rounded-lg transition-transform duration-300 ease-in-out hover:scale-105 max-w-xs w-full"
          />
        </div>
  
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">{character.name}</h1>
  
          <p><strong>Status:</strong> {character.status}</p>
          <p><strong>Species:</strong> {character.species}</p>
          {character.type && <p><strong>Type:</strong> {character.type}</p>}
          <p><strong>Gender:</strong> {character.gender}</p>
          <p><strong>Origin:</strong> {character.origin.name}</p>
          <p><strong>Location:</strong> {character.location.name}</p>
          <p><strong>Created:</strong> {new Date(character.created).toLocaleDateString()}</p>
  
          <section className="mt-6">
            <h2 className="text-2xl font-semibold mb-2">Episodes</h2>
            <ul className="list-disc list-inside max-h-64 overflow-y-auto border rounded p-2 bg-gray-50">
              {episodesData.map((ep) => (
                <Link href={`/episodes/${ep.id}`}>
                <li key={ep.id}>
                  <strong>{ep.episode}:</strong> {ep.name}
                </li>
                </Link>
              ))}
            </ul>
          </section>
        </div>
      </div>
    );
  }
  