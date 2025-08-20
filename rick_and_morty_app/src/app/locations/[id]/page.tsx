import Character from "@/components/character";

interface LocationRef {
    name: string;
    type: string;
    dimension:string;
    residents: string[]; 
    created: string;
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
    const res = await fetch(`https://rickandmortyapi.com/api/location/${params.id}`);
    const character: LocationRef = await res.json();
  
  
    return (
      <div className="p-6 max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
        
  
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">{character.name}</h1>
  
          {character.type && <p><strong>Type:</strong> {character.type}</p>}
          <p><strong>Created:</strong> {new Date(character.created).toLocaleDateString()}</p>
          <p><strong>Dimension:</strong>{character.dimension}</p>
  
          <section className="mt-6">
            <h2 className="text-2xl font-semibold mb-2">Episodes</h2>
            <div style={{display:"grid", padding:20,gap:15}} className="grid grid-cols-3">
              {character.residents.map((post) => (
                <Character key = {post} post={' '} url={post}/>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }
  