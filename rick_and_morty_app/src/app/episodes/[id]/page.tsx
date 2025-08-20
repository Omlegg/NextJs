import Character from "@/components/character";

interface LocationRef {
    name: string;
    url: string;
  }
  
  interface Episode {
    id: number;
    name: string;
    episode: string;
    air_date: string;
    characters: string[];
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
    episode: string[];
    url: string;
    created: string;
  }
  
  export default async function CharacterPage({ params }: { params: { id: number } }) {
    const res = await fetch(`https://rickandmortyapi.com/api/episode/${params.id}`);
    const character: Episode = await res.json();
  
    if (!character) return <p>No character found</p>;

  
    return (
      <div className="p-6 max-w-5xl mx-auto flex flex-col md:flex-row gap-8"  style={{
        marginTop: 20,
        background: "#9ECAD6",
        borderRadius: 5,
      }}>
  
        <div className="flex-1 text-center " >
          <h1 className="text-4xl font-bold mb-4">{character.name}</h1>
          <p><strong>Episode:</strong> {character.episode}</p>
          <p><strong>AirDate:</strong> {character.air_date}</p>
          <p><strong>Created:</strong> {new Date(character.created).toLocaleDateString()}</p>
  
          <h2 className="text-2xl font-semibold mb-2">Characters</h2>
          <div style={{display:"grid", padding:20,gap:15}} className="grid grid-cols-3 ">
            {character.characters.map((post) => (
                <Character key = {post} url={post}/>
            ))}
          </div>
        </div>
      </div>
    );
  }
  